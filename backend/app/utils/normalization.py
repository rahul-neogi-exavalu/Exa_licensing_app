import re

_PVT_LTD_SUFFIX_PATTERN = re.compile(
    r"\s*p(?:vt|rivate)\.?\s*ltd\.?\s*$", re.IGNORECASE
)


def normalize_tenant_name(raw_name: str) -> str:
    """Trim, strip a trailing 'Pvt Ltd'-style suffix, remove spaces, uppercase."""
    trimmed = raw_name.strip()
    without_suffix = _PVT_LTD_SUFFIX_PATTERN.sub("", trimmed)
    without_spaces = re.sub(r"\s+", "", without_suffix)
    return without_spaces.upper()


def normalize_email(raw_email: str) -> str:
    return raw_email.strip().lower()
