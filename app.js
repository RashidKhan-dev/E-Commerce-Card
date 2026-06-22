let products = [];

        function addProduct(){

            let name = prompt("Enter Product Name");
            let price = prompt("Enter Product Price");

            let newProduct = {
                name,
                price
            };

            // Spread Operator
            products = [...products, newProduct];

            displayProducts();
        }

        function displayProducts(){

            let container =
                document.getElementById("container");

            container.innerHTML = "";

            products.forEach(product => {

                // Destructuring
                let { name, price } = product;

                container.innerHTML += `
                    <div class="card">
                        <h3>${name}</h3>
                        <p>Price: Rs ${price}</p>
                    </div>
                `;
            });
        }