import { createTheme } from "@mantine/core";
import "./modal.css"
import "./navbar.css"
import "./tabs.css"
import "./passwordInput.css"
import "./dialog.css"
import "./menu.css"
export const theme = createTheme({
    components: {
        Modal: {
            classNames: {
                root: "modal-root",
                inner: "modal-inner",
                content: "modal-content",
                header: "modal-header",
                overlay: "modal-overlay",
                title: "modal-title",
                body: "modal-body",
                close: "modal-close"
            },
        },
        Menu: {
            classNames: {
                overlay: "menu-overlay",
                target: "menu-target",
                dropdown: "menu-dropdown",
                item: "menu-item",
                itemLabel: "menu-item-label",
                itemSection: "menu-item-section",
                divider: "menu-divider",
                label: "menu-label",
                itemIndicator: "menu-item-indicator",
                chevron: "menu-chevron",
                search: "menu-search"
            }
        },
        Menubar: {
            classNames: {
                root: "navbar-root",
                target: "navbar-target"
            }
        },
        Tabs: {
            classNames: {
                root: "tabs-root",
                list: "tabs-list",
                tab: "tabs-tab",
                panel: "tabs-panel",
                tabLabel: "tabs-tabs-label"
            }
        }, PasswordInput: {
            classNames: {
                wrapper: "password-wrapper",
                visibilityToggle: "password-toggle",
                section: "password-section",
                input: "password-input",
                bottomSection: "password-bottom",
                root: "password-root",
                label: "password-label",
                required: "password-required",
                description: "password-description",
                error: "password-error",
                success: "password-success",
                innerInput: "password-inner",
            }
        }, Dialog: {
            classNames: {
                root: "dialog-root",
                closeButton: "dialog-close"
            }
        }
    },
});