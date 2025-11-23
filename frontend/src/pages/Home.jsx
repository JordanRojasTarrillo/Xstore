import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Layers, Heart, Star, Sparkles, Lock } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: 'Gestión de Productos',
      description: 'Administra tu inventario con herramientas potentes y sencillas',
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Categorías Organizadas',
      description: 'Crea y personaliza categorías para mantener tu catálogo ordenado',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Experiencia Premium',
      description: 'Interfaz moderna y optimizada para máxima velocidad',
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: 'Seguro y Confiable',
      description: 'Protección de datos y acceso seguro para administradores',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mb-6"
          >
            <Heart className="w-20 h-20 mx-auto text-primary-500" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Bienvenido a <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-600">Xstore</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Sistema de gestión de productos y categorías con microservicios. Administra tu inventario de forma moderna y eficiente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/productos" className="btn-primary">
              Explorar Productos
            </Link>
            <Link to="/categorias" className="btn-secondary">
              Explorar Categorías
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card group hover:shadow-2xl"
            >
              <div className="text-primary-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            ¿Listo para comenzar?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Explora nuestro sistema de gestión de productos ahora mismo
          </p>
          <Link to="/productos" className="btn-primary inline-block">
            Ir a Productos
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
