import hashlib


def hash_password(plain_password: str) -> str:
    """Isolated so the algorithm can later be swapped for Argon2id/bcrypt."""
    return hashlib.sha256(plain_password.encode("utf-8")).hexdigest()


def verify_password(plain_password: str, password_hash: str) -> bool:
    return hash_password(plain_password) == password_hash
