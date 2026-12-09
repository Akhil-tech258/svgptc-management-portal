from .api_client import get_api_data


def get_total_students() -> int:
    data = get_api_data("students")
    return int(data["total_students"])
