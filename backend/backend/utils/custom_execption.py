from rest_framework import status


class ValidationError(Exception):
    def __init__(self, message, status=status.HTTP_500_INTERNAL_SERVER_ERROR):
        self.message = message
        self.status = status
        super().__init__(message)
