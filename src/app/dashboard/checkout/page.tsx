"use client";

import React, { useState } from 'react'
import AdminSidebar from '@/app/components/admin/admin-sidebar';
import BackToTop from '@/app/components/back-to-top';
import AdminNavbar from '@/app/components/navbar/admin-navbar';
import { useSession } from 'next-auth/react';
import { useCartStore } from '../../../../store/cartStore';
import Image from 'next/image';
import APIServices from '../../../../lib/services/api_services';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

const Checkout = () => {
    const { data:session} = useSession();
    const router = useRouter();

    const cart = useCartStore((state) => state.cart);
    const clearCart = useCartStore((state) => state.clearCart);

    const total = cart.reduce(
            (sum, item) => sum + parseInt(item.price) * item.quantity,
            0
        );
    const totalCartItems = useCartStore((state) => state.getTotalItems());


    const [checkoutData, setCheckoutData] = useState({
        user: "",
        products: [],
        price: "",
        mpesaphone: "",
        pickupaddress: "",
    })

    const handleChange = (e: { target: { name: any, value: any } }) => {
        const { name, value } = e.target;

        setCheckoutData(prev => ({
            ...prev,
            [name]: value,
        }));
    }   

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!session) return;

        const payload = {
            user: session.user.id,
            cart: cart,
            mpesaphone: checkoutData.mpesaphone,
        };

        const resp = await APIServices.post("shop/place-order/", payload, session?.accessToken);
        if(resp.success){
            toast.success("Order placed.");
            router.push("/dashboard/my-orders");
            clearCart();
        } else {
            toast.success(resp.message);
        }
    };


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
                                <h2 className="fw-medium mb-0">Checkout</h2>
                            </div>
                        </div>

                        <div className="mx-5">
                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-lg-8 col-12 mb-3">
                                        <div className="card mt-1">
                                            <div className="card-header">
                                                Customer Details
                                            </div>
                                            <div className="card-body">
                                                <div className="row">
                                                    <h6>{session?.user?.name}</h6>
                                                    <h6 className="fw-normal">{session?.user?.phone}</h6>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="card mt-3">
                                            <div className="card-header">
                                                Delivery Details
                                            </div>
                                            <div className="card-body">
                                                <p>Here are the items you are about to order.</p>
                                                <div className="row">
                                                    {cart.map((item: any) => (
                                                        <div key={item.id} className="col-lg-6 col-12 mb-3">
                                                            <div className="card border">
                                                                <div className="row p-2">
                                                                    <div className="col-lg-3 col-12">
                                                                        <Image src={item.image} alt={item.name} width={50} height={50} />
                                                                    </div>
                                                                    <div className="col-lg-9 col-12">
                                                                        <p className="fs-6 fw-normal">{item.name}</p>
                                                                        <p className="text-sm">KSh{parseInt(item.price).toLocaleString()}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="card mt-1">
                                            <div className="card-header">
                                                M-PESA Payments
                                            </div>
                                            <div className="card-body">
                                                <div className="row">
                                                    <input
                                                        type="tel"
                                                        name="mpesaphone"
                                                        className="border bg-light py-2"
                                                        placeholder="2547XXXXXXXX"
                                                        value={checkoutData.mpesaphone}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-12 mb-3">
                                          <div className="card bg-white">
                                              <div className="card-header">
                                                  <h5>Order Summary</h5>
                                              </div>
                                              <div className="card-body">
                                                  <p className="d-flex justify-content-between">Items total({totalCartItems}) <span>KSh {parseInt(total).toLocaleString()}</span></p>
                                                  <h3 className="fs-5 d-flex justify-content-between">Subtotal: <span>KSh {parseInt(total).toLocaleString()}</span></h3>

                                                  {totalCartItems > 0 && (
                                                      <div className="d-grid">
                                                          <button className="btn btn-primary btn-sm">Confirm Order</button>
                                                      </div>
                                                  )}


                                              </div>
                                          </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                  </div>
              </div>
          </section>
          <BackToTop/>
      </>
    )
}

export default Checkout