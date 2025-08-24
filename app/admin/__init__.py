from flask import Blueprint

admin = Blueprint('admin',__name__, url_prefix='/admin',  static_folder='admin_static',template_folder='admin_templates')

from . import view