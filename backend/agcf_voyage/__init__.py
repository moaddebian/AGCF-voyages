# Support pour PyMySQL
import pymysql
pymysql.install_as_MySQLdb()

# Note: Django's MySQL backend has been patched to accept PyMySQL
# See: venv/Lib/site-packages/django/db/backends/mysql/base.py

# Patch pour Python 3.14.0 compatibility
try:
    from .fix_python314 import *
except ImportError:
    pass

