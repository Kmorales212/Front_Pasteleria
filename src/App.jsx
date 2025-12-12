import React, { useState, useEffect } from 'react';
import { ShoppingCart, Store, Trash2, Plus, Minus, LogOut, Receipt, Package, ClipboardList, PlusCircle } from 'lucide-react';
// Asegúrate de que la ruta apunte a tu archivo api.js
import { userService, productService, cartService } from './services/api';

// ==========================================
// VISTAS (SCREENS)
// ==========================================

const LoginScreen = ({ onLogin, onNavigateToRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try { 
      await onLogin(email, password); 
    } catch (err) { 
      console.error(err);
      setError("Credenciales inválidas o error de conexión."); 
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg border-0 p-4" style={{ maxWidth: '400px', width: '100%', borderRadius: '15px' }}>
        <div className="text-center mb-4">
          <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
            <Store size={40} className="text-primary" />
          </div>
          <h2 className="fw-bold text-dark">Pastelería Mil Sabores</h2>
          <p className="text-muted">Ingresa a tu cuenta</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-floating mb-3">
            <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <label htmlFor="floatingInput">Correo Electrónico</label>
          </div>
          <div className="form-floating mb-3">
            <input type="password" className="form-control" id="floatingPassword" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <label htmlFor="floatingPassword">Contraseña</label>
          </div>
          
          {error && <div className="alert alert-danger py-2 text-center small">{error}</div>}
          
          <button type="submit" className="btn btn-primary w-100 btn-lg py-3 fw-bold shadow-sm">INGRESAR</button>
        </form>
        
        <div className="text-center mt-4">
          <p className="mb-0 text-muted">¿No tienes una cuenta?</p>
          <button onClick={onNavigateToRegister} className="btn btn-link text-decoration-none fw-bold">Regístrate aquí</button>
        </div>
      </div>
    </div>
  );
};

// === REGISTRO CON SELECCIÓN DE ROL (Para pruebas) ===
const RegisterScreen = ({ onRegister, onNavigateToLogin }) => {
  const [formData, setFormData] = useState({ email: '', password: '', name: '', role: 'CLIENT' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { 
        await onRegister(formData); 
        alert("¡Registro exitoso! Por favor inicia sesión."); 
        onNavigateToLogin();
    } catch (err) { 
        alert("Error al registrarse. Intenta nuevamente."); 
        console.error(err);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg border-0 p-4" style={{ maxWidth: '400px', width: '100%', borderRadius: '15px' }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">Crear Cuenta</h2>
          <p className="text-muted">Únete a nosotros</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-floating mb-3">
            <input 
                type="text" 
                className="form-control" 
                placeholder="Nombre" 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                required 
            />
            <label>Nombre Completo</label>
          </div>
          <div className="form-floating mb-3">
            <input type="email" className="form-control" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            <label>Correo Electrónico</label>
          </div>
          <div className="form-floating mb-3">
            <input type="password" className="form-control" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            <label>Contraseña</label>
          </div>

          {/* SELECTOR DE ROL */}
          <div className="form-floating mb-3">
            <select 
                className="form-select" 
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                value={formData.role}
            >
                <option value="CLIENT">Cliente (Comprador)</option>
                <option value="SELLER">Vendedor (Inventario)</option>
                <option value="ADMIN">Administrador (Total)</option>
            </select>
            <label>Selecciona tu Rol</label>
          </div>

          <button type="submit" className="btn btn-success w-100 btn-lg py-3 fw-bold shadow-sm">REGISTRARSE</button>
        </form>
        
        <div className="text-center mt-4">
          <button onClick={onNavigateToLogin} className="btn btn-link text-decoration-none">Volver al Inicio de Sesión</button>
        </div>
      </div>
    </div>
  );
};

const HomeScreen = ({ onChangeRoute }) => (
  <div className="text-center py-5">
    <div className="p-5 mb-4 bg-white rounded-3 shadow-sm border">
      <Store size={64} className="text-primary mb-4" />
      <h1 className="display-5 fw-bold text-dark">Bienvenido a la Pastelería</h1>
      <p className="col-md-8 fs-4 mx-auto text-muted mb-4">
        Los mejores pasteles artesanales, ahora con la comodidad de pedir desde tu casa.
      </p>
      <button onClick={() => onChangeRoute('catalogo')} className="btn btn-primary btn-lg px-5 shadow-sm">
        Ver Catálogo
      </button>
    </div>
  </div>
);

const CatalogScreen = ({ products, onAddToCart }) => {
  if (!products || products.length === 0) return (
    <div className="text-center py-5">
      <div className="spinner-border text-primary"></div>
      <p className="mt-2">Cargando productos o catálogo vacío...</p>
    </div>
  );
  
  return (
    <div className="py-4">
      <h2 className="text-center mb-4 fw-bold text-dark">Nuestros Productos</h2>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 justify-content-center">
        {products.map(p => <ProductCard key={p.id} producto={p} onAddToCart={onAddToCart} />)}
      </div>
    </div>
  );
};

const ProductCard = ({ producto, onAddToCart }) => {
  const [cantidad, setCantidad] = useState(1);
  return (
    <div className="col">
      <div className="card h-100 shadow-sm border-0 product-card-hover">
        <div style={{ height: '220px', overflow: 'hidden', borderTopLeftRadius: '0.375rem', borderTopRightRadius: '0.375rem' }}>
          <img 
            src={producto.imagenUrl || "https://placehold.co/400x300/f8f9fa/adb5bd?text=Pastel"} 
            className="w-100 h-100" 
            style={{ objectFit: 'cover' }} 
            alt={producto.nombre} 
          />
        </div>
        <div className="card-body d-flex flex-column p-4">
          <h5 className="card-title fw-bold mb-1">{producto.name || producto.nombre}</h5>
          <p className="card-text text-primary fw-bold fs-5 mb-3">${Number(producto.price || producto.precio).toLocaleString()}</p>
          
          <div className="mt-auto d-flex gap-2">
            <div className="input-group" style={{ width: '110px' }}>
              <button className="btn btn-outline-secondary px-2" onClick={() => setCantidad(c => Math.max(1, c - 1))}><Minus size={14} /></button>
              <span className="form-control text-center px-0 fw-bold bg-light">{cantidad}</span>
              <button className="btn btn-outline-secondary px-2" onClick={() => setCantidad(c => c + 1)}><Plus size={14} /></button>
            </div>
            {onAddToCart && (
                <button className="btn btn-primary flex-fill fw-bold shadow-sm" onClick={() => { onAddToCart(producto, cantidad); setCantidad(1); }}>
                Agregar
                </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// VISTA CARRITO
// ==========================================
const CartScreen = ({ cart, products, onRemove, onCheckout, isProcessing }) => { 
  const safeCart = Array.isArray(cart) ? cart : [];
  
  const getProductDetails = (cartItem) => {
      const idBusqueda = cartItem.productId || cartItem.productoId; 
      return products.find(p => p.id === idBusqueda) || {};
  };

  const total = safeCart.reduce((sum, item) => {
      const details = getProductDetails(item);
      const precio = details.price || details.precio || 0;
      const cantidad = item.quantity || item.cantidad || 1;
      return sum + (precio * cantidad);
  }, 0);

  if (!safeCart.length) return (
    <div className="text-center py-5">
      <div className="bg-light rounded-circle p-4 d-inline-block mb-3">
        <ShoppingCart size={48} className="text-muted" />
      </div>
      <h3 className="text-muted">Tu carrito está vacío</h3>
    </div>
  );

  return (
    <div className="py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h2 className="mb-4 fw-bold d-flex align-items-center gap-2">
            <span className="badge bg-primary rounded-pill">{safeCart.length}</span> Productos en Carrito
          </h2>
          <div className="card shadow-sm border-0 mb-4 overflow-hidden">
            <ul className="list-group list-group-flush">
              {safeCart.map((item, idx) => {
                 const details = getProductDetails(item);
                 const nombre = details.name || details.nombre || "Producto Cargando...";
                 const precio = details.price || details.precio || 0;
                 const cantidad = item.quantity || item.cantidad || 1;
                 const imgUrl = details.imagenUrl || "https://placehold.co/100?text=Pastel";
                 
                 return (
                    <li key={idx} className="list-group-item p-4 d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center gap-3">
                        <img src={imgUrl} alt={nombre} style={{width:'60px', height:'60px', objectFit:'cover'}} className="rounded bg-light" />
                        
                        <div className="bg-light rounded p-2 text-center" style={{minWidth:'50px'}}>
                          <span className="fw-bold fs-5">{cantidad}x</span>
                        </div>
                        <div>
                          <h5 className="mb-0 fw-bold">{nombre}</h5>
                          <small className="text-muted">Unitario: ${Number(precio).toLocaleString()}</small>
                        </div>
                      </div>
                      <div className="text-end">
                        <div className="fw-bold fs-5 text-primary mb-1">
                          ${(precio * cantidad).toLocaleString()}
                        </div>
                        <button 
                            onClick={() => onRemove(item)} 
                            disabled={isProcessing}
                            className={`btn btn-link text-danger p-0 text-decoration-none text-sm ${isProcessing ? 'disabled' : ''}`}
                        >
                          <Trash2 size={16} className="me-1"/> Eliminar
                        </button>
                      </div>
                    </li>
                 );
              })}
            </ul>
          </div>
        </div>
        
        <div className="col-lg-4">
          <div className="card shadow border-0 bg-primary text-white sticky-top" style={{ top: '100px' }}>
            <div className="card-body p-4">
              <h4 className="card-title mb-4 fw-bold">Resumen</h4>
              <div className="d-flex justify-content-between align-items-center mb-4 pb-4 border-bottom border-white border-opacity-25">
                <span className="fs-5">Total a Pagar</span>
                <span className="fs-2 fw-bold">${total.toLocaleString()}</span>
              </div>
              
              <button 
                onClick={onCheckout} 
                disabled={isProcessing} 
                className="btn btn-light w-100 py-3 fw-bold text-primary shadow-sm d-flex justify-content-center align-items-center gap-2"
              >
                {isProcessing ? (
                   <>
                     <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                     PROCESANDO...
                   </>
                ) : (
                   "CONFIRMAR COMPRA"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InvoiceScreen = ({ total, onFinalize }) => (
  <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
    <div className="card text-center shadow-lg border-0 p-5" style={{ maxWidth: '500px', width: '100%', borderRadius: '20px' }}>
      <div className="mb-4">
        <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-4">
          <Receipt size={64} className="text-success" />
        </div>
      </div>
      <h2 className="fw-bold mb-2">¡Gracias por tu compra!</h2>
      <p className="text-muted mb-4">Hemos procesado tu pedido exitosamente.</p>
      
      <div className="bg-light p-4 rounded-3 mb-4 border border-dashed">
        <p className="mb-1 text-uppercase text-muted small fw-bold">Total Pagado</p>
        <h1 className="text-success fw-bold m-0">${total.toLocaleString()}</h1>
      </div>
      
      <button onClick={onFinalize} className="btn btn-dark w-100 py-3 fw-bold">
        Volver a la Tienda
      </button>
    </div>
  </div>
);

const ContactScreen = () => (
  <div className="py-5 text-center">
    <h2 className="fw-bold mb-5">Nuestras Sucursales</h2>
    <div className="row justify-content-center g-4">
      <div className="col-md-5 col-lg-4">
        <div className="card h-100 shadow-sm border-0">
          <div className="card-body p-5">
            <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
              <Store size={32} className="text-primary" />
            </div>
            <h4 className="fw-bold">Central</h4>
            <p className="text-muted mb-0">Av. Principal 123, Ciudad</p>
            <p className="text-primary fw-bold">+56 2 2222 2222</p>
          </div>
        </div>
      </div>
      <div className="col-md-5 col-lg-4">
        <div className="card h-100 shadow-sm border-0">
          <div className="card-body p-5">
            <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
              <Store size={32} className="text-info" />
            </div>
            <h4 className="fw-bold">Norte</h4>
            <p className="text-muted mb-0">Calle Secundaria 456, Ciudad</p>
            <p className="text-info fw-bold">+56 2 3333 3333</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// NUEVAS VISTAS POR ROL
// ==========================================

// 1. VISTA VENDEDOR: TABLA DE INVENTARIO
const SellerInventoryScreen = ({ products }) => (
    <div className="py-4">
      <h2 className="text-center mb-4 fw-bold">Gestión de Inventario (Vendedor)</h2>
      <div className="card shadow-sm border-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="p-3">Imagen</th>
                <th className="p-3">Producto</th>
                <th className="p-3">Precio</th>
                <th className="p-3 text-center">Stock</th>
                <th className="p-3 text-center">Estado</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td className="p-3">
                    <img src={p.imagenUrl || "https://placehold.co/50"} alt="" style={{width:'40px', height:'40px', objectFit:'cover', borderRadius:'4px'}} />
                  </td>
                  <td className="fw-bold">{p.name || p.nombre}</td>
                  <td>${Number(p.price || p.precio).toLocaleString()}</td>
                  <td className="text-center fw-bold">{p.stock || 50}</td> 
                  <td className="text-center">
                    {(p.stock || 50) > 10 
                      ? <span className="badge bg-success">Disponible</span>
                      : <span className="badge bg-warning text-dark">Bajo Stock</span>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
  
  // 2. VISTA ADMIN: AGREGAR PRODUCTO (AHORA CONECTADA A LA API)
  const AdminAddProductScreen = ({ onAddProduct }) => {
      const [newProd, setNewProd] = useState({ name: '', price: '', stock: '', description: '', imagenUrl: '' });
      const [loading, setLoading] = useState(false);
  
      const handleSubmit = async (e) => {
          e.preventDefault();
          setLoading(true);
          try {
              // Convertimos números y enviamos
              await onAddProduct({
                  ...newProd,
                  price: Number(newProd.price),
                  stock: Number(newProd.stock),
                  imagenUrl: newProd.imagenUrl
              });
              
              alert("Producto agregado exitosamente a la Base de Datos");
              setNewProd({ name: '', price: '', stock: '', description: '', imagenUrl: '' });
          } catch (error) {
             // El error ya se muestra en el padre, pero aquí detenemos el flujo
          } finally {
             setLoading(false);
          }
      };
  
      return (
          <div className="container py-4" style={{maxWidth: '600px'}}>
              <h2 className="text-center mb-4 fw-bold text-danger">Panel Administrador: Agregar Producto</h2>
              <div className="card shadow border-0 p-4">
                  <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                          <label className="form-label fw-bold">Nombre del Producto</label>
                          <input type="text" className="form-control" value={newProd.name} onChange={e => setNewProd({...newProd, name: e.target.value})} required />
                      </div>
                      <div className="row">
                          <div className="col-md-6 mb-3">
                              <label className="form-label fw-bold">Precio ($)</label>
                              <input type="number" className="form-control" value={newProd.price} onChange={e => setNewProd({...newProd, price: e.target.value})} required />
                          </div>
                          <div className="col-md-6 mb-3">
                              <label className="form-label fw-bold">Stock Inicial</label>
                              <input type="number" className="form-control" value={newProd.stock} onChange={e => setNewProd({...newProd, stock: e.target.value})} required />
                          </div>
                      </div>
                      <div className="mb-3">
                          <label className="form-label fw-bold">URL de Imagen (Opcional)</label>
                          <input type="text" className="form-control" placeholder="https://..." value={newProd.imagenUrl} onChange={e => setNewProd({...newProd, imagenUrl: e.target.value})} />
                      </div>
                      <div className="mb-4">
                          <label className="form-label fw-bold">Descripción</label>
                          <textarea className="form-control" rows="3" value={newProd.description} onChange={e => setNewProd({...newProd, description: e.target.value})}></textarea>
                      </div>
                      <button type="submit" className="btn btn-danger w-100 fw-bold py-2" disabled={loading}>
                          {loading ? (
                             <span className="spinner-border spinner-border-sm me-2"></span>
                          ) : (
                             <PlusCircle size={18} className="me-2"/>
                          )}
                          {loading ? "Guardando..." : "Guardar Producto"}
                      </button>
                  </form>
              </div>
          </div>
      );
  };
  
  // 3. VISTA ADMIN: HISTORIAL DE VENTAS
  const AdminSalesScreen = () => (
      <div className="py-4">
          <h2 className="text-center mb-4 fw-bold text-danger">Registro de Ventas (Historial)</h2>
          <div className="alert alert-info text-center">
              Nota: Esta tabla muestra las ventas procesadas por el sistema.
          </div>
          <div className="card shadow-sm border-0">
              <table className="table table-striped">
                  <thead>
                      <tr>
                          <th>ID Venta</th>
                          <th>Fecha</th>
                          <th>Cliente</th>
                          <th>Total</th>
                          <th>Estado</th>
                      </tr>
                  </thead>
                  <tbody>
                      {/* Datos simulados */}
                      <tr><td>#1023</td><td>05/12/2025</td><td>Juan Pérez</td><td>$15,000</td><td><span className="badge bg-success">Pagado</span></td></tr>
                      <tr><td>#1024</td><td>05/12/2025</td><td>Maria Garcia</td><td>$8,500</td><td><span className="badge bg-success">Pagado</span></td></tr>
                      <tr><td>#1025</td><td>06/12/2025</td><td>Carlos Diaz</td><td>$42,000</td><td><span className="badge bg-warning text-dark">Pendiente</span></td></tr>
                  </tbody>
              </table>
          </div>
      </div>
  );

// ==========================================
// APP PRINCIPAL
// ==========================================

export default function App() {
  const [currentUser, setCurrentUser] = useState(null); 
  const [currentRoute, setCurrentRoute] = useState("login");
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]); 

  // Estado para guardar el total
  const [lastOrderTotal, setLastOrderTotal] = useState(0); 
  // Estado para loading en el checkout
  const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);

  // Helper para obtener el rol del usuario
  const getUserRole = () => currentUser?.role || currentUser?.rol || 'CLIENT';
  const getUserId = () => currentUser?.id || currentUser?.email;

  // Efecto: Recuperar sesión y redirigir según rol
  useEffect(() => {
    const storedUser = localStorage.getItem('usuario_sesion');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setCurrentUser(user);
        
        // Redirección inteligente al recargar
        const role = user.role || user.rol || 'CLIENT';
        if (role === 'ADMIN') setCurrentRoute('admin-ventas');
        else if (role === 'SELLER') setCurrentRoute('inventario');
        else setCurrentRoute(prev => prev === 'login' ? 'home' : prev);

      } catch (e) {
        console.error("Error al recuperar sesión:", e);
        localStorage.removeItem('usuario_sesion');
      }
    }
  }, []);

  // Efecto: Cargar datos iniciales
  useEffect(() => {
    if (currentUser) {
      // Todos los roles necesitan ver productos
      productService.getAll()
        .then(data => setProducts(data))
        .catch(err => console.error("Error cargando productos:", err));
        
      // Solo el cliente necesita cargar carrito
      if (getUserRole() === 'CLIENT') {
          const userId = getUserId(); 
          if (userId) {
              cartService.getCart(userId)
                .then(data => setCart(data || []))
                .catch(err => {
                    console.error("Error cargando carrito:", err);
                    setCart([]);
                });
          }
      }
    }
  }, [currentUser]);

  const total = cart.reduce((sum, item) => {
      const idBusqueda = item.productId || item.productoId; 
      const details = products.find(p => p.id === idBusqueda) || {};
      const precio = details.price || details.precio || 0;
      return sum + (precio * (item.quantity || item.cantidad || 1));
  }, 0);

  // Handlers
  const handleLogin = async (e, p) => { 
      const u = await userService.login(e, p); 
      localStorage.setItem('usuario_sesion', JSON.stringify(u));
      setCurrentUser(u); 
      
      const role = u.role || u.rol || 'CLIENT';
      if(role === 'ADMIN') setCurrentRoute("admin-ventas");
      else if(role === 'SELLER') setCurrentRoute("inventario");
      else setCurrentRoute("home");
  };
  
  const handleRegister = async (d) => { 
      await userService.create(d); 
      setCurrentRoute("login"); 
  };
  
  const handleAddToCart = async (p, c) => { 
      const userId = getUserId();
      await cartService.addToCart(userId, p.id, c); 
      cartService.getCart(userId).then(data => setCart(data || [])); 
  };
  
  const handleRemove = async (item) => { 
    const cartItemId = item.id; 
    await cartService.removeFromCart(cartItemId);
    setCart(prev => prev.filter(x => x.id !== cartItemId));
  };
  
  const handleCheckout = async () => { 
      setIsProcessingCheckout(true);
      const userId = getUserId();
      setLastOrderTotal(total);

      try {
          const deletePromises = cart.map(item => cartService.removeFromCart(item.id));
          await Promise.all(deletePromises);
      } catch (err) {
          console.error("Error limpiando carrito en servidor:", err);
      }

      setCart([]); 
      setIsProcessingCheckout(false); 
      setCurrentRoute("boleta"); 
  };

  // === AHORA SÍ: AGREGAR PRODUCTO REAL ===
  const handleManualAddProduct = async (newProduct) => {
      try {
          // 1. Enviamos a la API
          const savedProduct = await productService.create(newProduct);
          // 2. Actualizamos la lista visual
          setProducts(prev => [...prev, savedProduct]);
      } catch (error) {
          console.error("Error guardando producto", error);
          alert("Hubo un error al guardar en la base de datos.");
          throw error; // Lanzamos error para que el componente hijo lo sepa
      }
  };

  if (!currentUser) {
    return (
      <div className="bg-light min-vh-100">
        {currentRoute === "register" 
          ? <RegisterScreen onRegister={handleRegister} onNavigateToLogin={() => setCurrentRoute("login")} />
          : <LoginScreen onLogin={handleLogin} onNavigateToRegister={() => setCurrentRoute("register")} />
        }
      </div>
    );
  }

  const role = getUserRole();

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow sticky-top py-3">
        <div className="container">
          <a className="navbar-brand fw-bold d-flex align-items-center gap-2" href="#" onClick={(e) => {e.preventDefault(); if(role==='CLIENT') setCurrentRoute("home")}}>
            <Store /> PASTELERÍA 
            <span className="badge bg-white text-primary ms-2" style={{fontSize:'0.7rem'}}>{role === 'CLIENT' ? '' : role}</span>
          </a>
          
          <div className="d-flex align-items-center gap-3 order-lg-3">
             <span className="text-white-50 d-none d-md-block">{currentUser.name || currentUser.email}</span>
             <button onClick={() => {
                 localStorage.clear();
                 setCurrentUser(null); 
                 setCart([]); 
                 setCurrentRoute("login");
             }} className="btn btn-outline-light btn-sm">
               <LogOut size={18} />
             </button>
          </div>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
             <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-center order-lg-2" id="navbarContent">
            <ul className="navbar-nav mb-2 mb-lg-0 gap-3">
              
              {/* MENÚ CLIENTE */}
              {role === 'CLIENT' && (
                <>
                  <li className="nav-item"><button className={`nav-link btn btn-link ${currentRoute === 'home' ? 'active fw-bold' : ''}`} onClick={() => setCurrentRoute("home")}>Inicio</button></li>
                  <li className="nav-item"><button className={`nav-link btn btn-link ${currentRoute === 'catalogo' ? 'active fw-bold' : ''}`} onClick={() => setCurrentRoute("catalogo")}>Catálogo</button></li>
                  <li className="nav-item"><button className={`nav-link btn btn-link position-relative ${currentRoute === 'carrito' ? 'active fw-bold' : ''}`} onClick={() => setCurrentRoute("carrito")}>
                    Carrito {cart.length > 0 && <span className="badge rounded-pill bg-danger ms-1">{cart.length}</span>}
                  </button></li>
                </>
              )}

              {/* MENÚ VENDEDOR */}
              {role === 'SELLER' && (
                <li className="nav-item"><button className={`nav-link btn btn-link ${currentRoute === 'inventario' ? 'active fw-bold' : ''}`} onClick={() => setCurrentRoute("inventario")}>
                    <Package size={18} className="me-1"/> Inventario
                </button></li>
              )}

              {/* MENÚ ADMIN */}
              {role === 'ADMIN' && (
                <>
                  <li className="nav-item"><button className={`nav-link btn btn-link ${currentRoute === 'admin-ventas' ? 'active fw-bold' : ''}`} onClick={() => setCurrentRoute("admin-ventas")}>
                    <ClipboardList size={18} className="me-1"/> Ventas
                  </button></li>
                  <li className="nav-item"><button className={`nav-link btn btn-link ${currentRoute === 'admin-add' ? 'active fw-bold' : ''}`} onClick={() => setCurrentRoute("admin-add")}>
                    <PlusCircle size={18} className="me-1"/> Nuevo Producto
                  </button></li>
                  <li className="nav-item"><button className={`nav-link btn btn-link ${currentRoute === 'catalogo' ? 'active fw-bold' : ''}`} onClick={() => setCurrentRoute("catalogo")}>
                    Ver Catálogo
                  </button></li>
                </>
              )}

              <li className="nav-item"><button className={`nav-link btn btn-link ${currentRoute === 'contacto' ? 'active fw-bold' : ''}`} onClick={() => setCurrentRoute("contacto")}>Contacto</button></li>

            </ul>
          </div>
        </div>
      </nav>

      <main className="flex-grow-1 py-4">
        <div className="container">
            {/* RUTAS CLIENTE */}
            {role === 'CLIENT' && (
                <>
                    {currentRoute === "home" && <HomeScreen onChangeRoute={setCurrentRoute} />}
                    {currentRoute === "catalogo" && <CatalogScreen products={products} onAddToCart={handleAddToCart} />}
                    {currentRoute === "carrito" && <CartScreen cart={cart} products={products} onRemove={handleRemove} onCheckout={handleCheckout} isProcessing={isProcessingCheckout} />}
                    {currentRoute === "boleta" && <InvoiceScreen total={lastOrderTotal} onFinalize={() => setCurrentRoute("home")} />}
                </>
            )}

            {/* RUTAS VENDEDOR */}
            {role === 'SELLER' && (
                <>
                    {currentRoute === "inventario" && <SellerInventoryScreen products={products} />}
                </>
            )}

            {/* RUTAS ADMIN */}
            {role === 'ADMIN' && (
                <>
                    {currentRoute === "admin-ventas" && <AdminSalesScreen />}
                    {currentRoute === "admin-add" && <AdminAddProductScreen onAddProduct={handleManualAddProduct} />}
                    {currentRoute === "catalogo" && <CatalogScreen products={products} onAddToCart={null} />} 
                </>
            )}

            {currentRoute === "contacto" && <ContactScreen />}
        </div>
      </main>

      <footer className="bg-white text-center py-4 text-muted mt-auto border-top">
        <small>&copy; 2025 Pastelería Web. Todos los derechos reservados.</small>
      </footer>
    </div>
  );
}