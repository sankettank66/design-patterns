from dataclasses import dataclass, field
from enum import Enum
from datetime import datetime
from typing import List


class Role(Enum):
    ADMIN = "admin"
    EDITOR = "editor"
    VIEWER = "viewer"


@dataclass
class Permission:
    can_read: bool = True
    can_write: bool = False
    can_delete: bool = False


@dataclass
class AuditEntry:
    action: str
    timestamp: datetime
    user_id: str


class OverEngineeredUser:
    def __init__(
        self,
        user_id: str,
        name: str,
        email: str,
        password_hash: str,
        role: Role = Role.VIEWER,
        permissions: Permission | None = None,
        notifications_enabled: bool = True,
    ):
        self.id = user_id
        self.name = name
        self.email = email
        self._password_hash = password_hash
        self.role = role
        self.permissions = permissions or Permission()
        self.audit_log: List[AuditEntry] = []
        self.notifications_enabled = notifications_enabled

    def has_permission(self, action: str) -> bool:
        mapping = {"read": self.permissions.can_read, "write": self.permissions.can_write, "delete": self.permissions.can_delete}
        return mapping.get(action, False)

    def log_action(self, action: str) -> None:
        self.audit_log.append(AuditEntry(action=action, timestamp=datetime.now(), user_id=self.id))

    def send_notification(self, message: str) -> None:
        if self.notifications_enabled:
            print(f"[NOTIFICATION to {self.email}]: {message}")

    def change_role(self, new_role: Role) -> None:
        self.role = new_role
        self.log_action(f"role changed to {new_role.value}")
        self.send_notification(f"Your role has been changed to {new_role.value}")


@dataclass
class User:
    id: str
    name: str
    email: str
