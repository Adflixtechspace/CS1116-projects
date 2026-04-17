from flask import Flask, render_template, session, redirect, url_for, g, request, flash
from database import get_db, close_db
from flask_session import Session
from werkzeug.security import generate_password_hash, check_password_hash
from forms import RegistrationForm, LoginForm, TaskForm, TaskFilterForm, WorryForm, SettingsForm, SuggestionForm
from functools import wraps


app = Flask(__name__)
app.teardown_appcontext(close_db)
app.config["SECRET_KEY"] = "you-get-three-guesses"
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_TYPE"] = "filesystem"
Session(app)


@app.before_request
def load_logged_in_user():
    g.user = session.get("id", None)
    g.isadmin = session.get("isadmin", None)

def login_required(view):
    @wraps(view)
    def wrapped_view(*args, **kwargs):
        if g.user is None:
            return redirect(url_for("login", next=request.url))
        return view(*args, **kwargs)
    return wrapped_view

def admin_required(view):
    @wraps(view)
    def wrapped_view(*args, **kwargs):
        if g.isadmin != 1:
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapped_view


'''
Both regular and admins use standard login page
All users can use task manager, write a worry, 
settings and leaving suggestions for admins to view.
'''

# All routes


# Login, Logout, Register Routes:


# Route prompts user to fill in account details to log in.
@app.route("/", methods=["GET", "POST"])
def login():
    form = LoginForm()

    if form.validate_on_submit():
        username = form.username.data
        password = form.password.data
        
        db = get_db()
        account = db.execute("""SELECT id, username, password, isadmin FROM users
                    WHERE username = ?;""", (username,)).fetchone()
        
        if account is None:
            form.username.errors.append("Username doesn't exist")
        
        elif not check_password_hash(account["password"], password):
            form.password.errors.append("Incorrect password")
        else:
            session.clear()
            session['id'] = account['id']
            session['username'] = account['username']
            session['isadmin'] = account['isadmin']
            print (session['isadmin'])
            next_page = request.args.get("next")
            
            if not next_page:
                next_page = url_for("home")
            
            return redirect(next_page)
    
    return render_template("login.html", form=form)


# Route allows user to log out, clearing session data
@app.route("/logout")
@login_required
def logout():
    session.clear()
    return redirect(url_for("login"))


# Route allows user to register an account
@app.route("/register", methods=["GET","POST"])
def register():

    form = RegistrationForm()

    if form.validate_on_submit():
        username = form.username.data
        password = form.password.data
        
        db = get_db()
        conflict = db.execute("""SELECT * FROM users
                              WHERE username = ?;""", (username,)).fetchone()
        
        if conflict is not None:
            form.username.errors.append("Username already taken")
        else:
            db.execute("""INSERT INTO users (username, password)
                       VALUES (?,?);""", (username, generate_password_hash(password))) # Update to use password hash later
            db.commit()
            
            account = db.execute("""SELECT id, username, password FROM users
                    WHERE username = ?;""", (username,)).fetchone()
            session.clear()
            session['id'] = account['id']
            session['username'] = account['username']
            session['isadmin'] = 0
            
            return redirect(url_for('home'))
        
    return render_template("register.html", form=form)


# Home page routes


# Home page, user can see all active tasks and have options to open task manager and worry box
@app.route('/home')
@login_required
def home():
        
        db = get_db()
        tasks = db.execute("""SELECT id, task_context, duration FROM tasks
                           WHERE userid = ?
                           AND status = 'active';""", (session['id'],)).fetchall()
        
        if tasks == []:
            message = 'No Tasks Yet'
        else:
            message = 'Active Tasks:'
        
        return render_template("home.html", tasks=tasks, message=message, admin=session['isadmin'])


# Route updates an active task to be completed
@app.route("/complete_task/<int:task_id>", methods=["POST"])
@login_required
def complete_task(task_id):

    db = get_db()
    db.execute("""UPDATE tasks
               SET status = 'complete'
               WHERE id = ?;""", (task_id,))
    db.commit()
    
    flash("Task completed!")
    return redirect(url_for('home'))


# Task management routes


# Route displays all tasks, allowing user to edit status of tasks.
@app.route("/task_manager", methods=["GET","POST"])
@login_required
def task_manager():

    form = TaskFilterForm()
    db = get_db()
    search = False

    if form.validate_on_submit():
        search = True
        name = f"%{form.name.data}%"
        duration = f"%{form.duration.data}%"
        status = f"%{form.status.data}%".lower()

        if duration == '%All%':
            duration = '%%'
        if status == '%all%':
            status = '%%'

        tasks = db.execute("""SELECT id, task_context, status, duration FROM tasks
                        WHERE userid = ?
                        AND (status = 'active' OR status == 'backlog')
                        AND task_context LIKE ?
                        AND duration LIKE ?
                        AND status LIKE ?;""", (session['id'],name,duration,status)).fetchall()
    else:
        tasks = db.execute("""SELECT id, task_context, status, duration FROM tasks
                        WHERE userid = ?
                        AND (status = 'active' OR status == 'backlog');""", (session['id'],)).fetchall()
    
    if tasks == [] and search == True:
        message = 'No Tasks Matches The Filters'
    elif tasks == []:
        message = 'No Tasks Created Yet'
    else:
        message = 'All Tasks'

    return render_template("task_manager.html", form=form, tasks=tasks, message=message)


# Route allows users to add tasks to list of tasks, specifying name and duration of said task.
@app.route("/task_creator", methods=["GET","POST"])
@login_required
def task_creator():

    form = TaskForm()
    db = get_db()

    if form.validate_on_submit():
        task_context = form.task_context.data
        duration = form.duration.data

        db.execute("""INSERT INTO tasks (userid, task_context, duration)
                   VALUES (?,?,?);""", (session['id'], task_context, duration))
        db.commit()

        flash("Task Created!")
        return redirect(url_for('task_manager'))
    return render_template("task_creator.html", form=form)


# Route combines functions of updating a backlogged task to an active task or an active task to a backlogged task into one.
@app.route("/activate_deactivate_task/<int:task_id>", methods=["POST"])
@login_required
def activate_deactivate_task(task_id):

    db = get_db()
    status = list(db.execute("""SELECT status FROM tasks WHERE id = ?;""", (task_id,)).fetchone())
    
    if status[0] == 'backlog':
        task_data = db.execute("""SELECT 
            (SELECT duration FROM tasks WHERE id = ?) AS duration,
            (SELECT COUNT(*) FROM tasks WHERE status = 'active' AND userid = ?) AS active_count,
            (SELECT COUNT(*) FROM tasks WHERE status = 'active' AND duration = 'Long Term' AND userid = ?) AS long_term_count,
            max_active_tasks, 
            max_active_long_tasks
        FROM users 
        WHERE id = ?;""", (task_id, session['id'], session['id'], session['id'])).fetchone()
        
        duration, active_count, long_term_count, max_active, max_long = task_data
        
        if active_count < max_active and not (duration == 'Long Term' and long_term_count >= max_long):
            db.execute("""UPDATE tasks
                SET status = 'active'
                WHERE id = ?;""", (task_id,))
            db.commit()

            flash("Task Activated!")
        else:
            flash("Unable to activate task, you have hit the maximum allowed active tasks or active long term tasks. To adjust this, enter settings.")

    else: # status is set to active
        db.execute("""UPDATE tasks
            SET status = 'backlog'
            WHERE id = ?;""", (task_id,))
        db.commit()
        flash("Task Deactivated!")
    
    return redirect(url_for('task_manager'))


# Worry creator routes:


# Route prompts user to write in a worry into a textbox
@app.route("/worrybox", methods=["GET","POST"])
@login_required
def worrybox():
    form = WorryForm()

    if form.validate_on_submit():
        message = form.message.data
        
        db = get_db()
        db.execute("""INSERT INTO worrybox (userid, message)
                   VALUES (?,?);""", (session['id'], message))
        db.commit()
        
        flash("Worry stored into worry box!")

        return redirect(url_for('home'))
    
    return render_template("worrybox.html", form=form)


# Route lets user see all past worries
@app.route("/worrybox/archive")
@login_required
def worrybox_archive():
    db = get_db()
    
    worries = db.execute("""SELECT id, message, created_at FROM worrybox
                         WHERE userid = ?;""", (session['id'],)).fetchall()
    
    if worries == []:
        message = 'Worry Box is empty'
    else:
        message = 'Worries:'

    return render_template("worrybox_archive.html", worries=worries, message = message)


# Route with confirmation page before deleting a worry
@app.route("/worrybox/archive/confirmation/<int:worry_id>", methods=["POST"])
@login_required
def worrybox_archive_confirmation(worry_id):
    return render_template("worrybox_archive_confirmation.html", worry_id = worry_id)


# Route clears worry from database
@app.route("/clear_worry/<int:worry_id>", methods=["POST"])
@login_required
def clear_worry(worry_id):
    
    db = get_db()
    db.execute("""DELETE FROM worrybox
               WHERE id = ?
               AND userid = ?;""", (worry_id,session['id']))
    db.commit()
    
    flash("Worry Deleted!")
    return redirect(url_for('worrybox_archive'))


# Settings route


# Route allows user to modify settings such as the maximum active tasks and the maximum active long-term tasks
@app.route("/settings", methods=["GET","POST"])
@login_required
def settings():
    form = SettingsForm()

    if form.validate_on_submit():
        max_active_tasks = form.max_active_tasks.data
        max_active_long_tasks = form.max_active_long_tasks.data
        
        db = get_db()
        db.execute("""UPDATE users
                   SET max_active_tasks = ?, max_active_long_tasks = ?
                   WHERE id = ?""", (max_active_tasks, max_active_long_tasks, session['id']))
        db.commit()

        # Since max tasks are modified, current active tasks will be reset to 'backlog' for it to comply.
        db.execute("""UPDATE tasks
                   SET status = 'backlog'
                   WHERE status = 'active'
                   AND userid = ?;""", (session['id'],))
        db.commit()
        
        flash("Settings saved!")
        return redirect(url_for("home"))
    
    return render_template("settings.html", form=form)


# Suggestions route


# Route prompts user to write in a suggestion into a textbox
@app.route("/suggestion", methods=["GET","POST"])
@login_required
def suggestion():
    form = SuggestionForm()

    if form.validate_on_submit():
        suggestion = form.suggestion.data
        db = get_db()
        db.execute("""INSERT INTO suggestions (userid, suggestion)
                   VALUES (?,?);""", (session['id'], suggestion))
        db.commit()
        
        flash("Suggestion uploaded!")
        return redirect(url_for("home"))
    
    return render_template("suggestion.html", form=form)


# Admin exclusive routes


'''
Admin details:
Log into account via standars login page, like with any regular user
username: admin1
password: admin1

Admin features include a suggestions viewer and app statistics.
'''


# Route allows admins to view all suggestions
@app.route("/suggestions_viewer")
@login_required
@admin_required
def suggestions_viewer():
    
    db = get_db()
    suggestions = db.execute("""SELECT id, suggestion, created_at, userid FROM suggestions;""").fetchall()
    
    if suggestions == []:
        message = 'No suggestions yet'
    else:
        message = 'Suggestions:'

    return render_template("suggestions_viewer.html", suggestions=suggestions, message=message)


# Route with confirmation page before deleting a worry
@app.route("/suggestions_viewer/confirmation/<int:suggestion_id>", methods=["POST"])
@login_required
@admin_required
def suggestions_viewer_confirmation(suggestion_id):
    return render_template("suggestions_viewer_confirmation.html", suggestion_id = suggestion_id)


# Route clears suggestion from database
@app.route("/clear_suggestion/<int:suggestion_id>", methods=["POST"])
@login_required
@admin_required
def clear_suggestion(suggestion_id):
    
    db = get_db()
    db.execute("""DELETE FROM suggestions
               WHERE id = ?;""", (suggestion_id,))
    db.commit()
    
    flash("Suggestion cleared!")
    return redirect(url_for('suggestions_viewer'))


# Route allows admins to view statistics for website
@app.route("/appstats")
@login_required
@admin_required
def appstats():
    
    db = get_db()

    query = db.execute("""SELECT 
        (SELECT COUNT(*) FROM users) AS accounts,
        (SELECT COUNT(*) FROM tasks WHERE status IN ('backlog', 'active')) AS incomplete,
        (SELECT COUNT(*) FROM tasks WHERE status = 'complete') AS complete,
        (SELECT COUNT(*) FROM worrybox) AS worries,
        (SELECT COUNT(DISTINCT userid) FROM tasks) AS users_tasks,
        (SELECT COUNT(DISTINCT userid) FROM worrybox) AS users_worries;""").fetchone()

    data_list = {
        'Total accounts': query['accounts'], 
        'Number of incomplete tasks': query['incomplete'], 
        'Number of completed tasks': query['complete'], 
        'Number of users that created tasks':query['users_tasks'],
        'Percentage of users that created tasks':f"{int(query['users_tasks']*100/query['accounts'])}%",
        'Number of currently logged worries': query['worries'],
        'Number of users that have a worry in the worrybox':query['users_worries'],
        'Percentage of users that have a worry in the worrybox':f"{int(query['users_worries']*100/query['accounts'])}%"
    }
    return render_template("appstats.html", data_list = data_list)