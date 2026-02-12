import { publicRoutes, privateRoutes } from "./route"
import { Route, Routes } from "react-router-dom";
import PublicRoute from "../components/PublicRoute";
import PrivateRoute from "../components/PrivateRoute";
import NotFound from "../pages/NotFound";

const AppRoute = () => {
    return (
        <Routes>
            {publicRoutes.map((el) => {
                const Component = el.element;
                return (
                    <Route
                        key={el.path}
                        path={el.path}
                        element={
                            <PublicRoute>
                                <Component />
                            </PublicRoute>
                        }
                    />
                );
            })}
            {privateRoutes.map((route) => {
                const Component = route.element;
                return (
                    <Route
                        key={route.path}
                        path={route.path}
                        element={
                            <PrivateRoute access={route.access}>
                                <Component />
                            </PrivateRoute>
                        }
                    >
                        {route.children?.map((child) => {
                            const ChildComponent = child.element;
                            return (
                                <Route
                                    key={child.path}
                                    path={child.path}
                                    element={

                                        <ChildComponent />
                                    }
                                />
                            );
                        })}
                    </Route>
                );
            })}

            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default AppRoute