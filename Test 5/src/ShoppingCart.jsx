
import { useState } from 'react';

function ShoppingCart() {

  // 1. Products State
  const [products, setProducts] = useState([]);

  // 2. Product Name State
  const [productName, setProductName] = useState("");

  // 3. Price State
  const [price, setPrice] = useState("");

  // 4. Add Product
  const handleAddProduct = () => {

    if (productName.trim() === "" || price === "" || Number(price) <= 0) {
      return;
    }

    const newProduct = {
      id: crypto.randomUUID(),
      name: productName,
      price: Number(price),
      quantity: 1
    };

    setProducts([...products, newProduct]);

    setProductName("");
    setPrice("");
  };

  // 5. Increase Quantity
  const increaseQuantity = (id) => {

    setProducts(products.map(product =>
      product.id === id
        ? { ...product, quantity: product.quantity + 1 }
        : product
    ));

  };

  // 6. Decrease Quantity
  const decreaseQuantity = (id) => {

    setProducts(products.map(product =>
      product.id === id
        ? { ...product, quantity: Math.max(1, product.quantity - 1) }
        : product
    ));

  };

  // 7. Remove Product
  const removeProduct = (id) => {

    setProducts(products.filter(product => product.id !== id));

  };

  // 8. Calculate Total Price
  const totalPrice = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  return (
    <div>

      <h1>Simple Shopping Cart</h1>

      <h2>Add a Product</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
      />

      <input
        type="number"
        min={0}
        step={2}
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={handleAddProduct}>
        Add to Cart
      </button>

      <h2>Products in Cart</h2>

      <ul>
        {products.map(product => (
          <li key={product.id}>

            <strong>{product.name}</strong> - ${product.price.toFixed(2)}

            <br />

            Quantity:

            <button onClick={() => decreaseQuantity(product.id)}>
              -
            </button>

            {product.quantity}

            <button onClick={() => increaseQuantity(product.id)}>
              +
            </button>

            <br />

            <button onClick={() => removeProduct(product.id)}>
              Remove
            </button>

          </li>
        ))}
      </ul>

      <h2>Total Price: ${totalPrice.toFixed(2)}</h2>

    </div>
  );
}

export default ShoppingCart;
