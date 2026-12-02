import { useState } from 'react';
const products = [
    {
        id: 1, name: 'Laptop Stand', category: 'Office', price: 1200, inStock:
            true
    },
    {
        id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 800,
        inStock: true
    },
    {
        id: 3, name: 'Desk Lamp', category: 'Office', price: 1500, inStock: false
    },
    {
        id: 4, name: 'USB-C Hub', category: 'Electronics', price: 2500, inStock:
            true
    },
    {
        id: 5, name: 'Notebook Pack', category: 'Stationery', price: 300,
        inStock: true
    },
];
const initialFilters = {
    search: '', category: 'All', maxPrice: 3000,
    inStockOnly: false, sort: 'asc'
};
const Lab03 = () => {
    const [filters, setFilters] = useState(initialFilters);
    
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target; //destructure
        
        setFilters({
            ...filters, [name]: type === 'checkbox' ? checked : value
        });
    };
    
    const visible = products
        .filter((p) => p.name.toLowerCase().includes(filters.search.toLowerCase()))
        .filter((p) => filters.category === 'All' || p.category === filters.category)
        .filter((p) => p.price <= Number(filters.maxPrice))
        .filter((p) => !filters.inStockOnly || p.inStock)
        .sort((a, b) => (filters.sort === 'asc' ? a.price - b.price : b.price - a.price));

    return (
        <div>
            <h2>Products</h2>
            <p><input name="search" placeholder="Search" value={filters.search}
                onChange={handleChange} /></p>
            <p>
                <select name="category" value={filters.category} onChange=
                    {handleChange}>
                    <option>All</option>
                    <option>Office</option>
                    <option>Electronics</option>
                    <option>Stationery</option>
                </select>
            </p>
            <p>
                Max price: Rs. {filters.maxPrice}{' '}
                <input type="range" name="maxPrice" min="0" max="3000" step="100"
                    value={filters.maxPrice} onChange={handleChange} />
            </p>
            <p>
                <label>
                    <input type="checkbox" name="inStockOnly" checked=
                        {filters.inStockOnly} onChange={handleChange} /> In stock only
                </label>
            </p>
            <p>
                <label>
                    <input type="radio" name="sort" value="asc" checked={filters.sort
                        === 'asc'} onChange={handleChange} /> Price low to high
                </label>{' '}
                <label><input type="radio" name="sort" value="desc" checked={filters.sort
                    === 'desc'} onChange={handleChange} /> Price high to low
                </label>
            </p>
            <button onClick={() => setFilters(initialFilters)}>Reset
                filters</button>
            <ul>
                {visible.map((p) => (
                    <li key={p.id}>{p.name} - Rs. {p.price} {p.inStock ? '' : '(out of stock)'}</li>
                ))}
            </ul>
            {visible.length === 0 && <p>No products match.</p>}
        </div>
    );
};
export default Lab03;