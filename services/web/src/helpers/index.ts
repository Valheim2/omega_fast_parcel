import { PermissionAction, PermissionResource } from "@/enum";
import { User } from "@/types";

export function can(user: User, resource: PermissionResource | string, action: PermissionAction) {
    return user.userRoles.some((userRole) => {
        return userRole.role.isActive && userRole.role.rolePermissions.some((rolePermission) => {
            return rolePermission.permission.resource === resource && rolePermission.permission.action === action;
        });
    });
}