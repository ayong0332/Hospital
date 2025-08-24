from flask import Blueprint

sql = Blueprint('sql',__name__, url_prefix='/sql')

from . import view