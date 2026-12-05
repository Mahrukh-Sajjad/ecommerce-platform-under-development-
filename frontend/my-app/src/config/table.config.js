const tableConfig = {
  products: {
    title: "Products",
    columns: [
      { key: "image", label: "Image", type: "text" },
      { key: "name", label: "Product Name", type: "text" },
      { key: "category", label: "Category", type: "select", options: [] },
      { key: "price", label: "Price", type: "number" },
      { key: "stock", label: "Stock", type: "number" },
      {
        key: "status",
        label: "Status",
        type: "select",
        options: [
          { label: "Active", value: "active" },
          { label: "Inactive", value: "inactive" },
        ],
      },
      { key: "description", label: "Description", type: "textarea" },
    ],
    actions: ["view", "edit", "delete", "add"],
  },

  categories: {
    title: "Categories",
    columns: [
      { key: "image", label: "Image", type: "text" },
      { key: "name", label: "Category Name", type: "text" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "isActive", label: "Status", type: "checkbox" },
      { key: "sortOrder", label: "Sort Order", type: "number" },
    ],
    actions: ["view", "edit", "delete", "add"],
  },

  orders: {
    title: "Orders",
    columns: [
      { key: "user", label: "Customer", type: "text" },
      { key: "items", label: "Items", type: "textarea" },
      { key: "totalAmount", label: "Total Amount", type: "number" },
      { key: "paymentMethod", label: "Payment Method", type: "text" },
      { key: "paymentStatus", label: "Payment Status", type: "text" },
      { key: "status", label: "Order Status", type: "text" },
      { key: "createdAt", label: "Order Date", type: "date" },
    ],
    actions: ["view", "updateStatus"],
  },

  users: {
    title: "Users",
    columns: [
      { key: "name", label: "Name", type: "text" },
      { key: "email", label: "Email", type: "email" },
      { key: "phone", label: "Phone", type: "tel" },
      { key: "createdAt", label: "Registration Date", type: "date" },
      { key: "role", label: "Role", type: "select", options: [] },
    ],
    actions: ["view", "edit", "delete", "add"],
  },

  roles: {
    title: "Roles",
    columns: [
      { key: "name", label: "Role Name", type: "text" },
      {
        key: "Permissions",
        label: "Permissions",
        type: "multiselect",
        options: [
          // User Management
          { label: "View Users", value: "users.view" },
          { label: "View User By ID", value: "users.viewById" },
          { label: "Create Users", value: "users.create" },
          { label: "Edit Users", value: "users.edit" },
          { label: "Delete Users", value: "users.delete" },

          // Role Management
          { label: "View Roles", value: "roles.view" },
          { label: "View Role By ID", value: "roles.viewById" },
          { label: "Create Roles", value: "roles.create" },
          { label: "Edit Roles", value: "roles.edit" },
          { label: "Delete Roles", value: "roles.delete" },

          // Product Management
          { label: "View Products", value: "product.view" },
          { label: "View Product By ID", value: "product.viewById" },
          { label: "Create Products", value: "product.create" },
          { label: "Edit Products", value: "product.edit" },
          { label: "Delete Products", value: "product.delete" },

          // Orders Management
          { label: "View Orders", value: "orders.view" },
          { label: "View Order By ID", value: "orders.viewById" },
          { label: "Update Order Status", value: "orders.updateStatus" },

          // Category Management
          { label: "View Categories", value: "category.view" },
          { label: "View Category By ID", value: "category.viewById" },
          { label: "Create Categories", value: "category.create" },
          { label: "Update Categories", value: "category.update" },
          { label: "Delete Categories", value: "category.delete" },
        ],
      },
      { key: "createdAt", label: "Created Date", type: "date" },
    ],
    actions: ["view", "edit", "delete", "add"],
  },
};

export default tableConfig;
