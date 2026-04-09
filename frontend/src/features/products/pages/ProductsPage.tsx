import { useEffect, useMemo, useState } from 'react';
import { AppShell } from '../../../components/layout/AppShell';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { useProductsStore } from '../../../store/products.store';
import type { CreateProductPayload, Product } from '../../../types/product';

const initialForm: CreateProductPayload = {
  name: '',
  description: '',
  price: 0,
  stock: 0,
  category: '',
  isActive: true,
};

export function ProductsPage() {
  const {
    items,
    page,
    limit,
    total,
    totalPages,
    isLoading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  } = useProductsStore();

  const [form, setForm] = useState<CreateProductPayload>(initialForm);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    title: string;
    message: string;
  } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  const currentPage = Number.isFinite(page) && page > 0 ? page : 1;
  const currentLimit = Number.isFinite(limit) && limit > 0 ? limit : 6;
  const currentTotal = Number.isFinite(total) && total >= 0 ? total : items.length;
  const currentTotalPages =
    Number.isFinite(totalPages) && totalPages > 0 ? totalPages : 1;

  useEffect(() => {
    fetchProducts(currentPage, currentLimit);
  }, [fetchProducts]);

  useEffect(() => {
    if (!feedback) return;

    const timer = setTimeout(() => {
      setFeedback(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [feedback]);

  const title = useMemo(
    () => (editingProduct ? 'Editar producto' : 'Nuevo producto'),
    [editingProduct],
  );

  const filteredItems = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return items;

    return items.filter((product) => {
      return (
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
      );
    });
  }, [items, searchTerm]);

  const resetForm = () => {
    setForm(initialForm);
    setEditingProduct(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.description.trim() ||
      !form.category.trim() ||
      form.price <= 0 ||
      form.stock < 0
    ) {
      setFeedback({
        type: 'error',
        title: 'Ojo',
        message: 'Por favor, rellena correctamente todos los campos.',
      });
      return;
    }

    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id, form);
        setFeedback({
          type: 'success',
          title: 'Operación completada',
          message: `Producto "${form.name}" actualizado con éxito.`,
        });
      } else {
        await createProduct(form);
        setFeedback({
          type: 'success',
          title: 'Operación completada',
          message: `Producto "${form.name}" creado con éxito.`,
        });
      }

      resetForm();
      await fetchProducts(currentPage, currentLimit);
    } catch {
      setFeedback({
        type: 'error',
        title: 'Ups, ocurrió un problema',
        message: 'No se pudo guardar el producto.',
      });
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: product.category,
      isActive: product.isActive,
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      await deleteProduct(deleteTarget._id);
      setFeedback({
        type: 'success',
        title: 'Operación completada',
        message: `Producto "${deleteTarget.name}" eliminado correctamente.`,
      });
      setDeleteTarget(null);

      if (editingProduct?._id === deleteTarget._id) {
        resetForm();
      }

      const nextPage =
        filteredItems.length === 1 && currentPage > 1 ? currentPage - 1 : currentPage;

      await fetchProducts(nextPage, currentLimit);
    } catch {
      setFeedback({
        type: 'error',
        title: 'Ups, ocurrió un problema',
        message: 'No se pudo eliminar el producto.',
      });
    }
  };

  const getStockBadge = (product: Product) => {
    if (!product.isActive) {
      return {
        label: 'INACTIVO',
        className: 'bg-slate-100 text-slate-600 border border-slate-200',
      };
    }

    if (product.stock <= 10) {
      return {
        label: 'BAJO STOCK',
        className: 'bg-amber-100 text-amber-700 border border-amber-200',
      };
    }

    return {
      label: 'EN STOCK',
      className: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    };
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const startItem = currentTotal === 0 ? 0 : (currentPage - 1) * currentLimit + 1;
  const endItem = Math.min(currentPage * currentLimit, currentTotal);

  const visiblePages = Array.from({ length: currentTotalPages }, (_, index) => index + 1);

  return (
    <AppShell>
      <div className="space-y-6">
        {feedback ? (
          <div
            className={`flex items-start justify-between gap-4 rounded-2xl px-5 py-4 shadow-sm ${
              feedback.type === 'success'
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border border-red-200 bg-red-50 text-red-800'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-lg">
                {feedback.type === 'success' ? '✓' : '⚠'}
              </span>

              <div>
                <p className="text-sm font-semibold">{feedback.title}</p>
                <p className="text-sm">{feedback.message}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFeedback(null)}
              className={`text-sm font-medium transition ${
                feedback.type === 'success'
                  ? 'text-emerald-700 hover:text-emerald-900'
                  : 'text-red-700 hover:text-red-900'
              }`}
            >
              Cerrar
            </button>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                Formulario
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                {title}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Completa la información del producto para registrarlo o actualizarlo.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Nombre"
                placeholder="Ej. Laptop Pro X"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              />

              <Input
                label="Descripción"
                placeholder="Descripción breve del producto"
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
              />

              <Input
                label="Categoría"
                placeholder="Ej. Electrónica"
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, category: e.target.value }))
                }
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Precio"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={form.price}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, price: Number(e.target.value) }))
                  }
                />

                <Input
                  label="Stock"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={form.stock}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, stock: Number(e.target.value) }))
                  }
                />
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">Estado del producto</p>
                  <p className="text-xs text-slate-500">
                    Define si el producto estará disponible.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, isActive: !prev.isActive }))
                  }
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition ${
                    form.isActive ? 'bg-blue-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${
                      form.isActive ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button type="submit" className="min-w-[140px]">
                  {editingProduct ? 'Guardar cambios' : 'Nuevo Producto'}
                </Button>

                <Button type="button" variant="secondary" onClick={resetForm}>
                  Limpiar
                </Button>
              </div>
            </form>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                  Gestión de Productos
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                  Administra el inventario, edita registros y controla el estado de stock.
                </p>
              </div>

              <div className="w-full max-w-xs">
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    
                  </span>
                  <input
                    type="text"
                    placeholder="Buscar"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            {error ? (
              <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            ) : null}

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-left text-slate-500">
                    <tr>
                      <th className="px-5 py-4 font-semibold">ID</th>
                      <th className="px-5 py-4 font-semibold">Nombre</th>
                      <th className="px-5 py-4 font-semibold">Categoría</th>
                      <th className="px-5 py-4 font-semibold">Precio</th>
                      <th className="px-5 py-4 font-semibold">Stock</th>
                      <th className="px-5 py-4 font-semibold">Estado</th>
                      <th className="px-5 py-4 font-semibold">Acciones</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200 bg-white">
                    {isLoading ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center text-slate-500">
                          Cargando productos...
                        </td>
                      </tr>
                    ) : filteredItems.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center text-slate-500">
                          No se encontraron productos.
                        </td>
                      </tr>
                    ) : (
                      filteredItems.map((product, index) => {
                        const badge = getStockBadge(product);
                        const productCode = `PH${String(
                          index + 1 + (currentPage - 1) * currentLimit,
                        ).padStart(3, '0')}`;

                        return (
                          <tr key={product._id} className="transition hover:bg-slate-50">
                            <td className="px-5 py-4 font-medium text-slate-500">
                              {productCode}
                            </td>

                            <td className="px-5 py-4">
                              <div>
                                <p className="font-semibold text-slate-900">
                                  {product.name}
                                </p>
                                <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                                  {product.description}
                                </p>
                              </div>
                            </td>

                            <td className="px-5 py-4 text-slate-600">
                              {product.category}
                            </td>

                            <td className="px-5 py-4 font-medium text-slate-700">
                              {formatCurrency(product.price)}
                            </td>

                            <td className="px-5 py-4 text-slate-600">{product.stock}</td>

                            <td className="px-5 py-4">
                              <span
                                className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${badge.className}`}
                              >
                                {badge.label}
                              </span>
                            </td>

                            <td className="px-5 py-4">
                              <div className="flex flex-wrap gap-2">
                                <Button
                                  variant="ghost"
                                  onClick={() => handleEdit(product)}
                                  className="text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                                >
                                   Editar
                                </Button>

                                <Button
                                  variant="ghost"
                                  onClick={() => setDeleteTarget(product)}
                                  className="text-red-600 hover:bg-red-50 hover:text-red-700"
                                >
                                   Eliminar
                                </Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="text-sm text-slate-500">
                Mostrando {startItem}-{endItem} de {currentTotal} productos
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="secondary"
                  disabled={currentPage <= 1}
                  onClick={() => fetchProducts(currentPage - 1, currentLimit)}
                  className="h-10 px-4"
                >
                  Anterior
                </Button>

                {visiblePages.map((pageNumber) => {
                  const isActive = pageNumber === currentPage;

                  return (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => fetchProducts(pageNumber, currentLimit)}
                      className={`flex h-10 min-w-[40px] items-center justify-center rounded-xl px-3 text-sm font-semibold transition ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}

                <Button
                  variant="secondary"
                  disabled={currentPage >= currentTotalPages}
                  onClick={() => fetchProducts(currentPage + 1, currentLimit)}
                  className="h-10 px-4"
                >
                  Siguiente
                </Button>
              </div>
            </div>
          </section>
        </div>

        {deleteTarget ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
              <h3 className="text-lg font-bold text-slate-900">Confirmar Eliminación</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                ¿Estás seguro de que deseas eliminar{' '}
                <span className="font-semibold text-slate-900">
                  "{deleteTarget.name}"
                </span>
                ? Esta acción no se puede deshacer.
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
                  Cancelar
                </Button>
                <Button variant="danger" onClick={confirmDelete}>
                  Eliminar
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </AppShell>
  );
}