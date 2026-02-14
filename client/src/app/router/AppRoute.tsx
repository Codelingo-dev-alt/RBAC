import { publicRoutes, privateRoutes } from "./route"
import { Route, Routes } from "react-router-dom";
import PublicRoute from "../../shared/components/guards/PublicRoute";
import PrivateRoute from "../../shared/components/guards/PrivateRoute";
import NotFound from "../../features/not-found/pages/NotFound";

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
