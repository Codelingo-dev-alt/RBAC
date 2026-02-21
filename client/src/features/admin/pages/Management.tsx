import { useMemo, useState } from "react";
import { Button, Checkbox, Collapse, Modal, Popconfirm, Space, Table, Tooltip, message } from "antd";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import CreateRoleModal from "../components/CreateRoleModal";
import { deleteRole, useRoles, updateRole, type Role } from "../../../shared/services/api";
import useAuthStore from "../../../app/store/authSlice";
import { privateRoutes } from "../../../app/router/route";
import { useQueryClient } from "@tanstack/react-query";
import "./style.css";

interface PermissionTab {
  key: string;
  name: string;
}

interface PermissionPage {
  key: string;
  name: string;
  pagePermission?: string;
  tabs: PermissionTab[];
}

const Management = () => {
  const queryClient = useQueryClient();

  const { role: currentUserRole } = useAuthStore();
  const { data: roles = [], isLoading } = useRoles();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [modalPermissions, setModalPermissions] = useState<string[]>([]);
  const [expandedPages, setExpandedPages] = useState<string[]>([]);

  const permissionPages = useMemo<PermissionPage[]>(() => {
    return privateRoutes.reduce<PermissionPage[]>((pages, route) => {
      const pagePermission = route.access?.[0];
      const tabs =
        route.children
          ?.map((child) => ({
            key: child.access?.[0] || "",
            name: child.name || child.path,
          }))
          .filter((tab) => tab.key !== "") || [];

      if (!pagePermission && tabs.length === 0) {
        return pages;
      }

      pages.push({
        key: route.path,
        name: route.name || route.path,
        pagePermission,
        tabs,
      });
      return pages;
    }, []);
  }, []);

  const permissionCounts = useMemo(() => {
    const pages = permissionPages
      .map((page) => page.pagePermission)
      .filter((permission): permission is string => Boolean(permission));
    const tabs = permissionPages.flatMap((page) => page.tabs.map((tab) => tab.key));
    return { pages, tabs };
  }, [permissionPages]);

  const openEditModal = (role: Role) => {
    setEditingRole(role);
    setModalPermissions([...(role.permissions || [])]);
    const expandedByDefault = permissionPages.filter((page) => page.tabs.length > 0).map((page) => page.key);
    setExpandedPages(expandedByDefault);
  };

  const closeEditModal = () => {
    setEditingRole(null);
    setModalPermissions([]);
    setExpandedPages([]);
  };

  const updateModalPermission = (permission: string, checked: boolean) => {
    setModalPermissions((prev) => {
      const hasPermission = prev.includes(permission);
      if (checked && !hasPermission) {
        return [...prev, permission];
      }
      if (!checked && hasPermission) {
        return prev.filter((item) => item !== permission);
      }
      return prev;
    });
  };

  const togglePagePermissions = (page: PermissionPage, checked: boolean) => {
    const values = [page.pagePermission, ...page.tabs.map((tab) => tab.key)].filter(
      (value): value is string => Boolean(value),
    );
    setModalPermissions((prev) => {
      if (checked) {
        return [...new Set([...prev, ...values])];
      }
      return prev.filter((value) => !values.includes(value));
    });
  };

  const handleSaveModal = async () => {
    if (!editingRole) {
      return;
    }
    try {
      await updateRole(editingRole.id, { permissions: modalPermissions });
      message.success("Updated");
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      closeEditModal();
    } catch (err) {
      message.error("Failed to update");
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteRole(id);
      message.success("Deleted");
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    } catch (err) {
      message.error("Delete failed");
      console.error(err);
    }
  };

  const canAction = (role: Role) => {
    if (currentUserRole === 'superadmin') return true;
    return currentUserRole === 'admin' && !role.isSystem && !['admin', 'superadmin'].includes(role.id);
  };

  const visibleRoles = useMemo(
    () => (currentUserRole === "admin" ? roles.filter((r) => !["admin", "superadmin"].includes(r.id)) : roles),
    [currentUserRole, roles]
  );

  const columns = [
    {
      title: "Role Name",
      dataIndex: "name",
      className: "management-table-header-cell",
    },
    {
      title: "Pages",
      className: "management-table-header-cell",
      render: (_value: unknown, role: Role) =>
        permissionCounts.pages.filter((permission) => role.permissions.includes(permission)).length,
    },
    {
      title: "Tabs",
      className: "management-table-header-cell",
      render: (_value: unknown, role: Role) =>
        permissionCounts.tabs.filter((permission) => role.permissions.includes(permission)).length,
    },
    {
      title: "Actions",
      className: "management-table-header-cell",
      render: (_value: unknown, role: Role) => (
        <Space>
          <Tooltip title="Edit">
            <Button
              icon={<EditOutlined />}
              disabled={!canAction(role)}
              onClick={() => openEditModal(role)}
            />
          </Tooltip>
          <Popconfirm title="Delete?" onConfirm={() => handleDelete(role.id)} disabled={!canAction(role)}>
            <Button danger icon={<DeleteOutlined />} disabled={!canAction(role)} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <div className="management-header">
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsCreateModalOpen(true)}
          disabled={!["admin", "superadmin"].includes(currentUserRole || "")}
        >
          Create Role
        </Button>
      </div>
      <div className="management-table-shell">
        <Table
          rowKey="id"
          loading={isLoading}
          dataSource={visibleRoles}
          columns={columns}
          pagination={false}
          className="management-summary-table"
        />
      </div>
      <Modal
        title={`Pages${editingRole ? ` - ${editingRole.name}` : ""}`}
        open={Boolean(editingRole)}
        onCancel={closeEditModal}
        width={820}
        footer={
          <Space>
            <Button onClick={closeEditModal}>Cancel</Button>
            <Button type="primary" onClick={handleSaveModal} disabled={!editingRole || !canAction(editingRole)}>
              Save Changes
            </Button>
          </Space>
        }
      >
        <Collapse
          activeKey={expandedPages}
          onChange={(keys) => setExpandedPages(Array.isArray(keys) ? (keys as string[]) : [keys as string])}
          className="permission-collapse"
          items={permissionPages.map((page) => {
            const sectionPermissions = [page.pagePermission, ...page.tabs.map((tab) => tab.key)].filter(
              (permission): permission is string => Boolean(permission),
            );
            const checkedCount = sectionPermissions.filter((permission) => modalPermissions.includes(permission)).length;
            const masterChecked = checkedCount > 0 && checkedCount === sectionPermissions.length;
            const isIndeterminate = checkedCount > 0 && checkedCount < sectionPermissions.length;
            const hasChildren = page.tabs.length > 0;

            return {
              key: page.key,
              collapsible: hasChildren ? "header" : "disabled",
              label: (
                <div className="page-row-header">
                  <Checkbox
                    checked={masterChecked}
                    indeterminate={isIndeterminate}
                    onChange={(event) => togglePagePermissions(page, event.target.checked)}
                    disabled={!editingRole || !canAction(editingRole)}
                    onClick={(event) => event.stopPropagation()}
                  >
                    {page.name}
                  </Checkbox>
                </div>
              ),
              children: (
                <div className="tab-grid">
                  {page.tabs.map((tab) => (
                    <label key={tab.key} className="tab-item">
                      <Checkbox
                        checked={modalPermissions.includes(tab.key)}
                        onChange={(event) => updateModalPermission(tab.key, event.target.checked)}
                        disabled={!editingRole || !canAction(editingRole)}
                      >
                        {tab.name}
                      </Checkbox>
                    </label>
                  ))}
                </div>
              ),
              showArrow: hasChildren,
            };
          })}
        />
      </Modal>
      <CreateRoleModal
        isVisible={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onRoleCreated={() => {
          setIsCreateModalOpen(false);
          queryClient.invalidateQueries({ queryKey: ["roles"] });
        }}
      />
    </>
  );
};

export default Management;
