from flask_wtf import FlaskForm
from wtforms import StringField, TextAreaField, PasswordField, IntegerField, RadioField, SelectField, SubmitField
from wtforms.validators import InputRequired, EqualTo, NumberRange

# RegistrationForm is used to create an account and to register it into the database.
class RegistrationForm(FlaskForm):
    username = StringField("Username:", validators=[InputRequired()])
    password = PasswordField("Password:", validators=[InputRequired()])
    password2 = PasswordField("Confirm Password:", validators=[InputRequired(), EqualTo('password')])
    submit = SubmitField("Register")

# LoginForm used to log into an existing account on the database.
class LoginForm(FlaskForm):
    username = StringField("Username:", validators=[InputRequired()])
    password = PasswordField("Password:", validators=[InputRequired()])
    submit = SubmitField("Log in")

# TaskForm is used to input a task into the task table.
class TaskForm(FlaskForm):
    task_context = StringField("Enter task here:", validators=[InputRequired()])
    duration = RadioField("State duration of the task:", choices=['Short Term','Long Term'], default='Short Term', validators=[InputRequired()])
    submit = SubmitField("Save Task")

class TaskFilterForm(FlaskForm):
    name = StringField("Task name:")
    duration = SelectField('Duration:', choices=['All','Short Term','Long Term'])
    status = SelectField('Status:', choices=['All','Backlog','Active'])
    submit = SubmitField('Filter tasks')

# WorryForm is used to input a message into the worrybox table.
class WorryForm(FlaskForm):
    message = TextAreaField("Enter worry here:", validators=[InputRequired()])
    submit = SubmitField("Store into worry box")

# SettingsForm is used to update user settings in the users table.
class SettingsForm(FlaskForm):
    max_active_tasks = IntegerField("Max Active Tasks:", validators=[NumberRange(min=1,max=5)], default=3)
    max_active_long_tasks = IntegerField("Max Active Long Tasks:", validators=[NumberRange(min=0,max=1)], default=1)
    submit = SubmitField("Save changes")

# SuggestionForm is used to input a message into the suggestions table.
class SuggestionForm(FlaskForm):
    suggestion = TextAreaField("Enter suggestion here:", validators=[InputRequired()])
    submit = SubmitField("Upload suggestion")