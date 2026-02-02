"use client";

import React from 'react'
import { useCartStore } from '../../../../store/cartStore';
import NavbarDark from '@/app/components/navbar/navbar-dark';
import FooterTop from '@/app/components/footer-top';
import Footer from '@/app/components/footer/footer';
import BackToTop from '@/app/components/back-to-top';
import Image from 'next/image';
import { BsCart2 } from 'react-icons/bs';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const CartPage = () => {
    const { status } = useSession();
    const router = useRouter();

    const { cart, removeFromCart, updateQuantity } = useCartStore();
    const total = cart.reduce(
        (sum, item) => sum + parseInt(item.price) * item.quantity,
        0
    );
    const totalCartItems = useCartStore((state) => state.getTotalItems());

    const onCheckOut = async() => {
        if(status != "authenticated" ){
            router.push("/auth/login");
        } else {
            router.push("/dashboard/checkout");
        }
    }

    return (
        <>
            <NavbarDark/>
            <section className="bg-light">
                <div className="container">
                    <div className="row gx-5">
                        <div className="col-lg-8 col-md-8 col-12">

                            {totalCartItems > 0 ? (
                                <>
                                    {cart.map((item) => (
                                        <div key={item.id} className="row mb-1 bg-white py-2">
                                            <div className="col-lg-8 col-md-8 col-3">
                                                <div className="d-flex">
                                                    <Image src={item.image} alt={item.name} width={50} height={50} />
                                                    <p className="ps-2">{item.name}</p>
                                                </div>
                                                <div className="mt-3">
                                                    <button className="btn btn-xs btn-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
                                                </div>
                                            </div>

                                            <div className="col-lg-4 col-md-4 col-3">
                                                <h1 className='text-primary fw-bold fs-6'>KSh {parseInt(item.price).toLocaleString()}</h1>

                                                <div className="d-flex">
                                                    <button className="btn btn-danger btn-xs" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                                        -
                                                    </button>
                                                    <h1 className="px-3 fs-6 fw-normal">{item.quantity}</h1>
                                                    <button className="btn btn-success btn-xs" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                                        +
                                                    </button>
                                                </div>

                                            </div>
                                        </div>
                                    ))}
                                </>
                            ) : <div className="row">
                                <div className="col-12 text-center">
                                    <div>
                                        <BsCart2 className="fs-1" />
                                    </div>
                                    <h1 className="text-primary fs-4 mt-3">Your cart is empty!</h1>

                                    <Link href="/" className="btn btn-primary mt-4">Start Shopping</Link>
                                </div>
                            </div>
                            }
                            
                        </div>
                        
                        <div className="col-lg-4 col-md-4 col-12">
                            <div className="card bg-white">
                                <div className="card-header">
                                    <h5>Cart Summary</h5>
                                </div>
                                <div className="card-body">
                                    <p className="d-flex justify-content-between">Items total({totalCartItems}) <span>KSh {parseInt(total).toLocaleString()}</span></p>
                                    <h3 className="fs-5 d-flex justify-content-between">Subtotal: <span>KSh {parseInt(total).toLocaleString()}</span></h3>

                                    {totalCartItems > 0 && (
                                        <div className="d-grid">
                                            <button className="btn btn-primary btn-sm" onClick={onCheckOut}>Checkout</button>
                                        </div>
                                    )}
                                    
                                    
                                </div>
                            </div>
                            
                        </div>
                        
                    </div>
                </div>
            </section>

            <FooterTop/>
            <Footer/>
            <BackToTop/>
        </>
    );
}

export default CartPage