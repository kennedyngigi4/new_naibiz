"use client";

import AdminSidebar from '@/app/components/admin/admin-sidebar';
import BackToTop from '@/app/components/back-to-top';
import AdminNavbar from '@/app/components/navbar/admin-navbar';
import React, { useEffect, useState } from 'react'
import APIServices from '../../../../lib/services/api_services';
import { useSession } from 'next-auth/react';

const MyOrders = () => {
    const { data:session} = useSession();
    const [orders, setOrders] = useState<any[]>([]);

    useEffect(() => {
        const fetchOrders = async() => {
            const resp = await APIServices.get("shop/customer-orders/", session?.accessToken);
            console.log(resp);
            setOrders(resp);
        }
        fetchOrders();
    }, [session?.accessToken]);


    return (
        <>
            <AdminNavbar/>

            <section className="p-0">
                <div className="container-fluid p-0">
                    <div className="row user-dashboard g-0">
                        
                        <AdminSidebar/>
                        
                        <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 pt-5">
                            <div className="user-dashboard-box bg-light">
                                
                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-1">
                                    <h2 className="fw-medium mb-0">My Orders</h2>
                                </div>
                            </div>

                            {orders.length > 0 ? (
                                <div className="px-4 py-3">
                                    <table className="table table-bordered table-striped">
                                        <thead>
                                            <tr>
                                                <th scope="col">Order No.</th>
                                                <th scope="col">Status</th>
                                                <th scope="col">Payment Status</th>
                                                <th scope="col">Total Price(KSh)</th>
                                                <th scope="col">Total Items</th>
                                            </tr>
                                        </thead>
                                        <tbody>

                                            {orders?.map((order: any) => (
                                                <tr>
                                                    <th scope="row">{order.order_number}</th>
                                                    <td>{order.status}</td>
                                                    <td>{order.payment_status}</td>
                                                    <td>{parseInt(order.total_price).toLocaleString()}</td>
                                                    <td>{order.items_count}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <>
                                    No orders
                                </>
                            )}
                            

                        </div>
                    </div>
                </div>
            </section>
            <BackToTop/>
        </>
    );
}

export default MyOrders