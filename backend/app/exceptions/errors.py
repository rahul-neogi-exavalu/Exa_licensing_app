class AppError(Exception):
    """Base class for application-level errors handled by the global exception handler."""


class DuplicateEmailError(AppError):
    def __init__(self, message: str = "A user with this email already exists."):
        self.message = message
        super().__init__(message)


class InvalidCredentialsError(AppError):
    def __init__(self, message: str = "Invalid email or password."):
        self.message = message
        super().__init__(message)


class InactiveUserError(AppError):
    def __init__(self, message: str = "This account is inactive."):
        self.message = message
        super().__init__(message)
