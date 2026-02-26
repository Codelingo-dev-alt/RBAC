import { useMemo, useState } from "react";
import { Button, Checkbox, Collapse, Form, Input, Modal, Space, message } from "antd";
import { createRole } from "../../../shared/services/api";
import { privateRoutes } from "../../../app/router/route";

interface CreateRoleModalProps {
  isVisible: boolean;
  onClose: () => void;
  onRoleCreated?: () => void;
}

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

const CreateRoleModal = ({ isVisible, onClose, onRoleCreated }: CreateRoleModalProps) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [permissions, setPermissions] = useState<string[]>([]);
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

  const allPermissions = useMemo(
    () =>
      permissionPages.flatMap((page) =>
        [page.pagePermission, ...page.tabs.map((tab) => tab.key)].filter(
          (permission): permission is string => Boolean(permission),
        ),
      ),
    [permissionPages],
  );

  const resetState = () => {
    form.resetFields();
    setPermissions([]);
    setExpandedPages([]);
  };

  const closeModal = () => {
    resetState();
    onClose();
  };

  const updatePermission = (permission: string, checked: boolean) => {
    setPermissions((prev) => {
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
      (permission): permission is string => Boolean(permission),
    );
    setPermissions((prev) => {
      if (checked) {
        return [...new Set([...prev, ...values])];
      }
      return prev.filter((permission) => !values.includes(permission));
    });
  };

  const selectedPageCount = permissionPages.filter((page) => page.pagePermission && permissions.includes(page.pagePermission)).length;
  const selectedTabCount = permissionPages.flatMap((page) => page.tabs).filter((tab) => permissions.includes(tab.key)).length;

  const handleOk = async () => {
    try {
      setLoading(true);
      const { roleName } = await form.validateFields();
      if (permissions.length === 0) {
        message.warning("Select at least one page or tab.");
        return;
      }
      await createRole({ name: roleName, permissions });
      message.success("Role created");
      resetState();
      onClose();
      onRoleCreated?.();
    } catch (err) {
      if (typeof err === "object" && err !== null && "errorFields" in err) {
        return;
      }
      message.error("Failed to create role");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Create New Role"
      open={isVisible}
      onOk={handleOk}
      onCancel={closeModal}
      confirmLoading={loading}
      width={820}
      destroyOnHidden
      className="create-role-modal"
      okText="Create Role"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="roleName"
          label="Role Name"
          rules={[{ required: true, whitespace: true, message: "Role name is required." }]}
        >
          <Input placeholder="e.g. Operations Manager" />
        </Form.Item>
      </Form>

      <div className="create-role-toolbar">
        <Space wrap>
          <Button size="small" onClick={() => setPermissions(allPermissions)}>
            Select All
          </Button>
          <Button size="small" onClick={() => setPermissions([])}>
            Clear All
          </Button>
          <Button
            size="small"
            onClick={() =>
              setExpandedPages(permissionPages.filter((page) => page.tabs.length > 0).map((page) => page.key))
            }
          >
            Expand All
          </Button>
          <Button size="small" onClick={() => setExpandedPages([])}>
            Collapse All
          </Button>
        </Space>
        <div className="create-role-summary">
          Selected: {selectedPageCount} pages, {selectedTabCount} tabs
        </div>
      </div>

      <Collapse
        activeKey={expandedPages}
        onChange={(keys) => setExpandedPages(Array.isArray(keys) ? (keys as string[]) : [keys as string])}
        className="permission-collapse"
        items={permissionPages.map((page) => {
          const sectionPermissions = [page.pagePermission, ...page.tabs.map((tab) => tab.key)].filter(
            (permission): permission is string => Boolean(permission),
          );
          const checkedCount = sectionPermissions.filter((permission) => permissions.includes(permission)).length;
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
                      checked={permissions.includes(tab.key)}
                      onChange={(event) => updatePermission(tab.key, event.target.checked)}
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
      {permissions.length === 0 ? <div className="create-role-hint">Pick at least one permission to continue.</div> : null}
    </Modal>
  );
};

export default CreateRoleModal;
