The Design Prompt: "Nested Role-Based Access Control (RBAC) Management System"
Overview: Create a professional administrative interface for managing user role permissions. The design consists of two primary components: a high-level summary table and a detailed configuration modal.

Component 1: The Summary Table (Dashboard View)

Structure: A clean, horizontal table with four main columns: Role Name, Pages, Tabs, and Actions.

Data Presentation: * The "Pages" and "Tabs" columns should not show checkboxes; instead, they display numerical summaries (e.g., "5" or "10") representing the total number of allowed items for that role.

The "Actions" column contains two distinct buttons: a Delete icon and an Edit/Pencil icon.

Visual Style: High-contrast borders, bold headers, and rounded corners for the table container.

Component 2: The Nested Permission Modal (Detail View)

Trigger: This modal opens when a user clicks the "Edit" button in the summary table.

Header: Labeled "Pages," focusing on granular control for the selected role.

The Accordion/Collapse Logic:

Permissions are grouped by "Page Name" (e.g., Admin Page, Analytics, Products).

Each Page row contains a title, a master checkbox for bulk selection, and an expansion toggle (a "V" or Chevron icon).

The Tab Grid (Inner Content): * When a Page is expanded, it reveals a sub-grid of "Tabs".

Tabs are arranged in a multi-column grid (3–4 columns) to prevent excessive vertical scrolling.

Each tab has a label and a corresponding checkbox.

Footer Actions: Primary "Save Changes" and secondary "Cancel" buttons at the bottom right.

Core User Experience Goal:
The design must eliminate horizontal scrolling by moving the 50+ granular checkboxes into a structured, vertical modal where users can expand only the sections they need to edi


https://excalidraw.com/#json=0nEvnUqN9I8Opkveu1Nz3,dgdKm9shi7rdy26k4gpEaQ - design