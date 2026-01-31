import { publicRoutes, privateRoutes } from "./route"
import { Route, Routes } from "react-router-dom";
import PublicRoute from "../components/PublicRoute";
import PrivateRoute from "../components/PrivateRoute";
import NotFound from "../pages/NotFound";
import React from "react";

const AppRoute = () => {
    return (
        <Routes>
            {publicRoutes.map((el) => (
                <React.Fragment key={el.path}>
                    <Route
                        path={el.path}
                        element={
                            <PublicRoute>
                                <el.element />
                            </PublicRoute>
                        }
                    />
                </React.Fragment>
            ))}

            {privateRoutes.map((el) => (
                <React.Fragment key={el.path}>
                    <Route
                        path={el.path}
                        element={
                            <PrivateRoute access={el.access}>
                                <el.element />
                            </PrivateRoute>
                        }
                    />
                </React.Fragment>
            ))}

            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default AppRoute