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
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  useEffect(() => {
  if (!submitMessage) return;

  const timer = setTimeout(() => {
    setSubmitMessage(null);
  }, 2500);

  return () => clearTimeout(timer);
}, [submitMessage]);

  const title = useMemo(
    () => (editingProduct ? 'Editar producto' : 'Crear producto'),
    [editingProduct],
  );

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
  form.price < 0 ||
  form.stock < 0
) {
  setSubmitMessage('Completa correctamente todos los campos');
  return;
}

    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id, form);
        setSubmitMessage('Producto actualizado correctamente');
      } else {
        await createProduct(form);
        setSubmitMessage('Producto creado correctamente');
      }
      resetForm();
    } catch {
      setSubmitMessage('Ocurrió un error al guardar el producto');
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
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('¿Seguro que deseas eliminar este producto?');
    if (!confirmed) return;

    try {
      await deleteProduct(id);
      setSubmitMessage('Producto eliminado correctamente');
    } catch {
      setSubmitMessage('No se pudo eliminar el producto');
    }
  };

  return (
    <AppShell>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[380px_1fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">{title}</h2>
            <p className="mt-1 text-sm text-slate-500">
              Completa la información del producto
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Nombre"
              placeholder="Ej. Fertilizante Orgánico"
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
              label="Precio"
              type="number"
              value={form.price}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, price: Number(e.target.value) }))
              }
            />

            <Input
              label="Stock"
              type="number"
              value={form.stock}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, stock: Number(e.target.value) }))
              }
            />

            <Input
              label="Categoría"
              placeholder="Ej. Agroinsumos"
              value={form.category}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, category: e.target.value }))
              }
            />

            {submitMessage ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                {submitMessage}
              </div>
            ) : null}

            <div className="mt-2 flex gap-3">
              <Button type="submit">
                {editingProduct ? 'Actualizar' : 'Crear'}
              </Button>
              <Button type="button" variant="secondary" onClick={resetForm}>
                Limpiar
              </Button>
            </div>
          </form>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Productos</h2>
              <p className="mt-1 text-sm text-slate-500">
                Total registrados: {total}
              </p>
            </div>
          </div>

          {error ? (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </div>
          ) : null}

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Nombre</th>
                  <th className="px-4 py-3 font-medium">Categoría</th>
                  <th className="px-4 py-3 font-medium">Precio</th>
                  <th className="px-4 py-3 font-medium">Stock</th>
                  <th className="px-4 py-3 font-medium">Estado</th>
                  <th className="px-4 py-3 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                      Cargando productos...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                      No hay productos registrados
                    </td>
                  </tr>
                ) : (
                  items.map((product) => (
                    <tr key={product._id} className="hover:bg-slate-50">
                      <td className="px-4 py-4 font-medium text-slate-900">
                        {product.name}
                      </td>
                      <td className="px-4 py-4 text-slate-600">{product.category}</td>
                      <td className="px-4 py-4 text-slate-600">
                        ${product.price.toLocaleString()}
                      </td>
                      <td className="px-4 py-4 text-slate-600">{product.stock}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            product.isActive
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {product.isActive ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-2">
                          <Button
                            variant="secondary"
                            onClick={() => handleEdit(product)}
                          >
                            Editar
                          </Button>
                          <Button
                            variant="danger"
                            onClick={() => handleDelete(product._id)}
                          >
                            Eliminar
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              Página {page} de {totalPages} · {limit} por página
            </p>

            <div className="flex gap-2">
              <Button
                variant="secondary"
                disabled={page <= 1}
                onClick={() => fetchProducts(page - 1, limit)}
              >
                Anterior
              </Button>
              <Button
                variant="secondary"
                disabled={page >= totalPages}
                onClick={() => fetchProducts(page + 1, limit)}
              >
                Siguiente
              </Button>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}