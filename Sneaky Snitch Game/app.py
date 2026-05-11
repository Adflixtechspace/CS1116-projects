from flask import Flask, render_template, session, redirect, url_for, g, request
from database import get_db, close_db
from flask_session import Session
from werkzeug.security import generate_password_hash, check_password_hash
from forms import RegistrationForm, LoginForm
from functools import wraps

app = Flask(__name__)
app.teardown_appcontext(close_db)
app.config["SECRET_KEY"] = "you-get-four-guesses"
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_TYPE"] = "filesystem"
Session(app)

@app.before_request
def load_logged_in_user():
    g.user = session.get("id", None)

def login_required(view):
    @wraps(view)
    def wrapped_view(*args, **kwargs):
        if g.user is None:
            return redirect(url_for("login", next=request.url))
        return view(*args, **kwargs)
    return wrapped_view


# Routes

# Route loads the home page
@app.route("/")
def index():
    return render_template("index.html", title="Home")


# Route loads the Instructions page
@app.route("/instructions")
def instructions():
    return render_template("instructions.html", title="Instructions")


# Route loads the Normal Mode game page
@app.route("/normalMode")
def normalMode():
    return render_template("normalMode.html", title="Normal Mode")


# Route loads the Hard Mode game page
@app.route("/hardMode")
def hardMode():
    return render_template("hardMode.html", title="Hard Mode")


# Route prompts user to fill in account details to log in.
@app.route("/login", methods=["GET", "POST"])
def login():
    form = LoginForm()

    if form.validate_on_submit():
        username = form.username.data
        password = form.password.data
        
        db = get_db()
        account = db.execute("""SELECT * FROM users
                    WHERE username = ?;""", (username,)).fetchone()
        
        if account is None:
            form.username.errors.append("Username doesn't exist")
        
        elif not check_password_hash(account["password"], password):
            form.password.errors.append("Incorrect password")
        else:
            session.clear()
            session['id'] = account['id']
            session['username'] = account['username']

            return(redirect(url_for("index")))
    
    return render_template("login.html", form=form, title="Login")


# Route allows user to log out, clearing session data
@app.route("/logout")
@login_required
def logout():
    session.clear()
    return redirect(url_for("index"))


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
                       VALUES (?,?);""", (username, generate_password_hash(password)))
            db.commit()
            
            account = db.execute("""SELECT * FROM users
                    WHERE username = ?;""", (username,)).fetchone()
            session.clear()
            session['id'] = account['id']
            session['username'] = account['username']
            
            return redirect(url_for('index'))
        
    return render_template("register.html", form=form, title="Register")


# Route takes the mode and score from the game and stores it into the records database alongside the username in the session
@app.route("/store_game_data", methods=["POST"])
def store_game_data():
    mode = request.form["mode"]
    score = int(request.form["score"])
    if g.user:
        db = get_db()
        db.execute("""INSERT INTO records (username, mode, score)
                VALUES (?,?,?);""", (session['username'], mode, score))
        db.commit()
    return "success"


# Route displays leaderboards
@app.route("/leaderboards")
def leaderboards():
    
    db = get_db()
    normalModeLeaderboards = db.execute("""SELECT username, score, timestamp FROM records WHERE mode='normal' ORDER BY score DESC, timestamp DESC LIMIT 10;""").fetchall()
    hardModeLeaderboards = db.execute("""SELECT username, score, timestamp FROM records WHERE mode='hard' ORDER BY score DESC, timestamp DESC LIMIT 10;""").fetchall()
    leaderboards = [normalModeLeaderboards, hardModeLeaderboards]

    return render_template("leaderboards.html", leaderboards=leaderboards, title="Leaderboards")
