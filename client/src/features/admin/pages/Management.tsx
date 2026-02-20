import { useMemo, useState } from "react";
import { Button, Checkbox, Popconfirm, Space, Table, message } from "antd";
import { DeleteOutlined, PlusOutlined, SaveOutlined } from "@ant-design/icons";
import CreateRoleModal from "../components/CreateRoleModal";
import { deleteRole, useRoles, updateRole, type Role } from "../../../shared/services/api";
import useAuthStore from "../../../app/store/authSlice";
import { privateRoutes } from "../../../app/router/route";
import { useQueryClient } from "@tanstack/react-query";

const Management = () => {

  const queryClient = useQueryClient();

  const { role: currentUserRole } = useAuthStore();
  const { data: roles = [], isLoading } = useRoles();
  const [draftOverrides, setDraftOverrides] = useState<Record<string, string[]>>({});

  const OPTIONS = useMemo(() => {
    const pages = privateRoutes
      .filter(r => r.access?.[0])
      .map(r => ({ label: r.name || r.path, value: r.access![0] }));
    const tabs = privateRoutes
      .flatMap(p => (p.children || []).map(c => ({ label: c.name, value: c.access?.[0] || "" })))
      .filter(o => o.value !== "");
    return [...pages, ...tabs];
  }, []);

  const baseDrafts = useMemo(() => {
    const nextDrafts: Record<string, string[]> = {};
    roles.forEach((r) => {
      nextDrafts[r.id] = r.permissions || [];
    });
    return nextDrafts;
  }, [roles]);

  const getDraftPermissions = (roleId: string) => draftOverrides[roleId] ?? baseDrafts[roleId] ?? [];

  const handleSave = async (role: Role) => {
    try {
      await updateRole(role.id, { permissions: getDraftPermissions(role.id) });
      message.success("Updated");
      queryClient.invalidateQueries({ queryKey: ["roles"] });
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

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const columns = [
    { title: "Role Name", dataIndex: "name" },
    {
      title: "Permissions",
      render: (_value: unknown, role: Role) => (
        <Checkbox.Group
          options={OPTIONS}
          value={getDraftPermissions(role.id)}
          disabled={!canAction(role)}
          onChange={checked => setDraftOverrides(prev => ({ ...prev, [role.id]: checked as string[] }))}
        />
      ),
    },
    {
      title: "Actions",
      render: (_value: unknown, role: Role) => (
        <Space>
          <Button type="primary" icon={<SaveOutlined />} disabled={!canAction(role)} onClick={() => handleSave(role)}>Save</Button>
          <Popconfirm title="Delete?" onConfirm={() => handleDelete(role.id)} disabled={!canAction(role)}>
            <Button danger icon={<DeleteOutlined />} disabled={!canAction(role)}>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <div style={{ marginBottom: 12 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsCreateModalOpen(true)} disabled={currentUserRole !== 'superadmin'}>
          Create Role
        </Button>
      </div>
      <Table rowKey="id" loading={isLoading} dataSource={visibleRoles} columns={columns} pagination={false} />
      <CreateRoleModal isVisible={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onRoleCreated={() => { setIsCreateModalOpen(false); queryClient.invalidateQueries({ queryKey: ["roles"] }); }} />
    </>
  );
};

export default Management;
