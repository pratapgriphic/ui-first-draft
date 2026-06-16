import { RouterProvider } from "react-router-dom";
import { router } from "../router";
import { SecurityProvider } from "../providers/SecurityProvider";
import { ContextMenuProvider } from "../components/context-menu/ContextMenuProvider";

export function App() {
  return (
    <SecurityProvider>
      <ContextMenuProvider>
        <RouterProvider router={router} />
      </ContextMenuProvider>
    </SecurityProvider>
  );
}
