from flask import Blueprint,render_template

bcjl = Blueprint('bcjl',__name__, url_prefix='/bcjl',  static_folder='bcjl_static',template_folder='bcjl_templates')

from . import view