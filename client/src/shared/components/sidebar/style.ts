import styled from "styled-components";
import { Layout } from "antd";

const { Sider } = Layout;

export const SideBarStyled = styled(Sider)`
  background-color: #fff !important;
  border-right: 1px solid #f0f0f0;
  transition: all 0.2s ease-in-out;

  .sidebar {
    background-color: #fff;
    height: 100%;
    padding: 30px 16px;
    display: flex;
    flex-direction: column;
    overflow: hidden;

    &__header {
      display: flex;
      align-items: center;
      justify-content: ${props => (props.collapsed ? "center" : "space-between")};
      gap: 12px;
      margin-bottom: 24px;
      min-height: 40px;
      padding: 0 4px;

      h1 {
        font-size: 18px;
        color: #00a6fb;
        white-space: nowrap;
        margin: 0;
        opacity: ${props => (props.collapsed ? 0 : 1)};
        visibility: ${props => (props.collapsed ? "hidden" : "visible")};
        transition: opacity 0.3s, visibility 0.3s;
        width: ${props => (props.collapsed ? "0" : "auto")};
      }
    }

    &__wrapper {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
    }

    &__setting {
      margin-top: auto;
      padding-top: 24px;
      margin-bottom: 0px;
      border-top: 1.5px solid #e2dadaff;
      width: 100%;
      display: flex;
      justify-content: center;
    }

    .logout-button {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: ${props => (props.collapsed ? "center" : "flex-start")};
      gap: ${props => (props.collapsed ? "0" : "8px")};
      transition: all 0.3s;
      
      span {
        display: ${props => (props.collapsed ? "none" : "inline")};
      }
    }

    .toggle-button {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      min-width: 32px;
    }
  }

  /* ANTD STYLES */
  .ant-menu {
    border: none !important;
  }

  .ant-menu-item {
    margin-inline: 0 !important;
    width: 100% !important;
    border-radius: 8px !important;
  }

  .ant-menu-title-content {
    opacity: ${props => (props.collapsed ? 0 : 1)};
    transition: opacity 0.3s;
  }
`;
