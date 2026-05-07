export const roleLinks = {
  schoolAdmin: [
    { label: "Signup Codes", route: "/codes", icon: "key-outline" },
    { label: "Payments", route: "/payments", icon: "card-outline" },
  ],

  shared: [
    { label: "Notifications", route: "/notifications", icon: "notifications-outline" },
    { label: "FAQ", route: "/faq", icon: "help-circle-outline" },
    { label: "Support", route: "/support", icon: "call-outline" },
    { label: "About", route: "/about", icon: "information-circle-outline" },
  ],
};

export const getRoleLinks = (role) => {
  const extra = roleLinks[role] || [];
  return [...extra, ...roleLinks.shared];
};