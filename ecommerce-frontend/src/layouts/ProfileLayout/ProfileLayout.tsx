// React
import { NavLink, Outlet, useLocation } from "react-router-dom";

// Ant desing
import { Row, Col, Menu } from "antd";
import type { CSSProperties } from "react";


const ProfileLayout = () => {
    const location = useLocation();

    // تحديد العنصر المفعل بناءً على المسار الحالي
    // (هنا نفترض أن المسار الأساسي هو حساب المستخدم والآخر هو orders)
    const getSelectedKey = () => {
        if (location.pathname.endsWith("/orders")) {
            return ["orders"];
        }
        return ["account"];
    };

    const menuItemStyle: CSSProperties = {
        padding: "16px",
        fontWeight: "bold",
        fontSize: "24px",
        marginBottom: "10px"

    }
    return (
        <Row gutter={16}>
            <Col xs={24} md={6}>
                <Menu
                    mode="inline"
                    selectedKeys={getSelectedKey()}
                    style={{ padding: "16px", marginBottom: "24px" }}
                    items={[
                        {
                            key: "account",
                            label: <NavLink to="" end>Account Info</NavLink>,
                            style: menuItemStyle
                        },
                        {
                            key: "orders",
                            label: <NavLink to="orders">My Orders</NavLink>,
                            style: menuItemStyle
                        },
                        {
                            key: "wishlist",
                            label: <NavLink to="/wishlist">My Wishlist</NavLink>,
                            style: menuItemStyle
                        },
                    ]}
                />
            </Col>
            <Col xs={24} md={18}>
                <Outlet />
            </Col>
        </Row>
    );
};

export default ProfileLayout;