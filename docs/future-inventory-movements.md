# Modulo Futuro De Movimientos De Inventario

Este modulo queda reservado para una fase futura. La primera version mantiene stock directo en `Product` y, opcionalmente, en `ProductVariant`, con validacion server-side antes de confirmar pedidos.

## Objetivo

Registrar cada cambio de stock con trazabilidad operativa y administrativa.

## Modelo Sugerido

```txt
InventoryMovement
- id
- productId
- variantId opcional
- type
- quantity
- previousStock
- newStock
- reason
- orderId opcional
- adminUserId opcional
- metadata Json opcional
- createdAt
```

Tipos sugeridos:

```txt
SALE
RESTOCK
MANUAL_ADJUSTMENT
RETURN
CANCELLATION
DAMAGE
```

## Reglas

- Ningun movimiento debe permitir stock negativo.
- Las ventas deben descontar stock dentro de la misma transaccion que confirma el pedido.
- Los ajustes manuales deben registrar `AdminLog`.
- El panel administrador debe mostrar historial por producto y variante.
- La capa publica nunca debe exponer `costPrice` ni datos internos de inventario.