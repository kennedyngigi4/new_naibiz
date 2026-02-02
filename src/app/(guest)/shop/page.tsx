"use client";

import React, { useEffect, useState } from 'react'
import NavbarDark from '@/app/components/navbar/navbar-dark';
import FooterTop from '@/app/components/footer-top';
import Footer from '@/app/components/footer/footer';
import BackToTop from '@/app/components/back-to-top';
import APIServices from '../../../../lib/services/api_services';
import Image from 'next/image';
import { useCartStore } from '../../../../store/cartStore';
import { toast } from 'react-toastify';


const ShopPage = () => {
    const [products, setProducts] = useState<any[]>([]);
    const addToCart = useCartStore((state) => state.addToCart);

    useEffect(() => {
        const fetchProducts = async() => {
            const res = await APIServices.get(`shop/all/`);
            console.log(res);
            setProducts(res);
        }
        fetchProducts();
    }, []);


    const onAddToCart = async(product: any) => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.main_image,
        });
        toast.success(product.name + " added to cart.");
    }

    return (
        <>
            <NavbarDark/>

            <section className="bg-light">
                <div className="container">
                    <div className="row align-items-center justify-content-between mb-4">
                        <div className="col-xl-5 col-lg-5 col-md-5 col-sm-6 col-6">
                            <div className="">
                                <h6 className="fw-medium mb-0">Shop</h6>
                            </div>
                        </div>
                    </div>

                    <div className="row align-items-center justify-content-center g-xl-4 g-3">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="col-xl-3 col-lg-3 col-md-3 col-sm-4 col-6"
                            >
                                <div className="card product-card">
                                    {/* Image wrapper */}
                                    <div className="product-image-wrapper">
                                        <Image
                                            src={product.main_image}
                                            alt={product.name}
                                            fill
                                            className="product-image"
                                        />
                                    </div>

                                    {/* Card body */}
                                    <div className="card-body d-flex flex-column">
                                        <h6 className="fw-normal mb-1 text-truncate text-primary">
                                            {product.name}
                                        </h6>

                                        <p className="fs-6 fw-semibold mb-3">
                                            KSh {parseInt(product.price).toLocaleString()}
                                        </p>

                                        {/* Push button to bottom */}
                                        <button className="btn btn-dark btn-sm mt-auto" onClick={() => onAddToCart(product)}>
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <FooterTop/>
            <Footer/>
            <BackToTop/>
        </>
    );
}

export default ShopPage