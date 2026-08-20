document.addEventListener(
    "DOMContentLoaded",
    function() {


        /* ================= PRODUCTS ================= */

        displayProducts(products);


        /* ================= CATEGORY ================= */

        document
            .querySelectorAll(
                ".category-btn"
            )
            .forEach(button => {

                button.addEventListener(
                    "click",
                    function() {

                        filterCategory(
                            this.dataset.category
                        );

                    }
                );

            });


        /* ================= SEARCH ================= */

        const searchInput =
            document.getElementById(
                "searchInput"
            );


        if (searchInput) {

            searchInput.addEventListener(
                "input",
                applyFilters
            );

        }


        /* ================= FLAVOR ================= */

        const flavorFilter =
            document.getElementById(
                "flavorFilter"
            );


        if (flavorFilter) {

            flavorFilter.addEventListener(
                "change",
                applyFilters
            );

        }


        /* ================= PRICE ================= */

        const priceFilter =
            document.getElementById(
                "priceFilter"
            );


        if (priceFilter) {

            priceFilter.addEventListener(
                "change",
                applyFilters
            );

        }


        /* ================= CART ================= */

        const cartBtn =
            document.getElementById(
                "cartBtn"
            );


        const cartModal =
            document.getElementById(
                "cartModal"
            );


        const closeCart =
            document.getElementById(
                "closeCart"
            );


        if (cartBtn) {

            cartBtn.addEventListener(
                "click",
                function() {

                    cartModal.classList.add(
                        "show"
                    );

                }
            );

        }


        if (closeCart) {

            closeCart.addEventListener(
                "click",
                function() {

                    cartModal.classList.remove(
                        "show"
                    );

                }
            );

        }


        /* ================= CHECKOUT ================= */

        const checkoutBtn =
            document.getElementById(
                "checkoutBtn"
            );


        if (checkoutBtn) {

            checkoutBtn.addEventListener(
                "click",
                checkout
            );

        }


        /* ================= THEME ================= */

        const themeBtn =
            document.getElementById(
                "themeBtn"
            );


        if (themeBtn) {

            themeBtn.addEventListener(
                "click",
                toggleTheme
            );

        }


        /* ================= RTL ================= */

        const directionBtn =
            document.getElementById(
                "directionBtn"
            );


        if (directionBtn) {

            directionBtn.addEventListener(
                "click",
                toggleDirection
            );

        }


        /* ================= COMBOS ================= */

        document
            .querySelectorAll(
                ".combo-btn"
            )
            .forEach(button => {

                button.addEventListener(
                    "click",
                    function() {

                        addCombo(
                            this.dataset.name,
                            this.dataset.price
                        );

                    }
                );

            });


        /* ================= MOBILE MENU ================= */

        const menuBtn =
            document.getElementById(
                "menuBtn"
            );


        const mobileMenu =
            document.getElementById(
                "mobileMenu"
            );


        if (menuBtn) {

            menuBtn.addEventListener(
                "click",
                function() {

                    mobileMenu.classList.toggle(
                        "show"
                    );

                }
            );

        }


        /* ================= CART INITIALIZE ================= */

        updateCart();

    }
);