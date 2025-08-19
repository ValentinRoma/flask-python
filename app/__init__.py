from flask import Flask
from flask_bootstrap import Bootstrap
from .config import Config
import unittest
from app.auth import auth

def create_app():
    app=Flask(__name__)
    bootstrap = Bootstrap(app)
    app.config.from_object(Config)
    app.register_blueprint(auth)
    @app.cli.command()
    def test():
        tests = unittest.TestLoader().discover('tests')
        unittest.TextTestRunner().run(tests)
    return app
