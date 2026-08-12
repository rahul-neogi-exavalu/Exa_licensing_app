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


class InvalidSessionError(AppError):
    def __init__(self, message: str = "Your session has expired. Please sign in again."):
        self.message = message
        super().__init__(message)


class InvalidPlanError(AppError):
    def __init__(self, message: str = "The selected plan is not available."):
        self.message = message
        super().__init__(message)


class InvalidProductError(AppError):
    def __init__(self, message: str = "The selected product is not available."):
        self.message = message
        super().__init__(message)


class LicenseNotFoundError(AppError):
    def __init__(self, message: str = "No active license was found for that license key."):
        self.message = message
        super().__init__(message)
