import { publicRoutes, privateRoutes } from "./route"
import { Route, Routes } from "react-router-dom";
import PublicRoute from "../../shared/components/guards/PublicRoute";
import PrivateRoute from "../../shared/components/guards/PrivateRoute";
import NotFound from "../../features/not-found/pages/NotFound";

const AppRoute = () => {
    return (
        <Routes>
            {publicRoutes.map((route) => (
                <Route
                    key={route.path}
                    path={route.path}
                    element={
                        <PublicRoute>
                            <route.element />
                        </PublicRoute>
                    }
                />
            ))}

            {privateRoutes.map((route) => (
                <Route
                    key={route.path}
                    path={route.path}
                    element={
                        <PrivateRoute access={route.access}>
                            <route.element />
                        </PrivateRoute>
                    }
                >
                    {route.children?.map((child) => (
                        <Route
                            key={child.path}
                            path={child.path}
                            element={
                                <PrivateRoute access={child.access} withLayout={false}>
                                    <child.element />
                                </PrivateRoute>
                            }
                        />
                    ))}
                </Route>
            ))}

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};

export default AppRoute;
