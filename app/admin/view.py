from flask import render_template
from . import admin


@admin.route('/')
def admin_index():
    return render_template('admin_index.html')