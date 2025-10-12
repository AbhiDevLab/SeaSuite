"use client";

import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  onSnapshot,
  orderBy,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/contexts/auth-context";
import { logger } from "@/lib/logger";
import type { StationeryItem, StationeryOrder } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart, Plus, Minus, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CartItem extends StationeryItem {
  quantity: number;
}

export function StationeryOrdering() {
  const [items, setItems] = useState<StationeryItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<StationeryOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<
    "all" | "gifts" | "chocolates" | "books"
  >("all");
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchItems();
    const unsubscribe = subscribeOrders();
    return () => {
      unsubscribe && unsubscribe();
    };
  }, []);

  const fetchItems = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "stationeryMenu"));
      const itemsData = querySnapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        .filter((item: any) => item.available) as StationeryItem[];
      setItems(itemsData);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch catalog items",
        variant: "destructive",
      });
      logger.error("Failed to fetch stationery items", {
        error: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const subscribeOrders = () => {
    try {
      const qy = query(
        collection(db, "stationeryOrders"),
        where("voyagerId", "==", user!.id),
        orderBy("createdAt", "desc")
      );
      return onSnapshot(qy, (snap) => {
        const data = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          createdAt: d.data().createdAt?.toDate?.() || new Date(),
          updatedAt: d.data().updatedAt?.toDate?.() || new Date(),
        })) as StationeryOrder[];
        setOrders(data);
      });
    } catch (error: any) {
      logger.error("Failed to subscribe stationery orders", {
        error: error.message,
      });
      return () => {};
    }
  };

  const addToCart = (item: StationeryItem) => {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);
    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    toast({
      title: "Added to cart",
      description: `${item.name} added to your cart`,
    });
  };

  const updateQuantity = (itemId: string, change: number) => {
    setCart(
      cart
        .map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter((item) => item.id !== itemId));
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add items to your cart before placing an order",
        variant: "destructive",
      });
      return;
    }

    try {
      const orderData = {
        voyagerId: user!.id,
        items: cart.map((item) => ({
          itemId: item.id,
          quantity: item.quantity,
          name: item.name,
          price: item.price,
        })),
        totalAmount: cart.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
        status: "pending" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const docRef = await addDoc(
        collection(db, "stationeryOrders"),
        orderData
      );
      logger.logOrderPlaced(user!.id, "stationery", docRef.id);

      // Notify supervisor role
      try {
        await fetch("/api/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            toRole: "supervisor",
            title: "New stationery order",
            body: `Order ${docRef.id} placed by ${user!.name || user!.email}`,
            metadata: { orderId: docRef.id },
          }),
        });
      } catch (e) {
        // non-blocking
      }

      toast({
        title: "Order placed successfully",
        description: "Your stationery order has been submitted",
      });

      setCart([]);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to place order",
        variant: "destructive",
      });
      logger.error("Failed to place stationery order", {
        error: error.message,
      });
    }
  };

  const filteredItems =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (loading) {
    return <div className="text-center">Loading catalog...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Stationery Catalog</h2>
          <p className="text-muted-foreground">
            Order gifts, chocolates, and books
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-muted-foreground" />
          <Badge variant="secondary">{cartItemCount} items</Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Catalog Items */}
        <div className="lg:col-span-2">
          <Tabs
            value={activeCategory}
            onValueChange={(v) => setActiveCategory(v as any)}
          >
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="gifts">Gifts</TabsTrigger>
              <TabsTrigger value="chocolates">Chocolates</TabsTrigger>
              <TabsTrigger value="books">Books</TabsTrigger>
            </TabsList>

            <TabsContent value={activeCategory} className="mt-4">
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredItems.map((item) => (
                  <Card key={item.id}>
                    <CardHeader>
                      <img
                        src={item.imageUrl || "/placeholder.svg"}
                        alt={item.name}
                        className="mb-4 h-32 w-full rounded-md object-cover"
                      />
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-primary">
                          ${item.price.toFixed(2)}
                        </span>
                        <Button size="sm" onClick={() => addToCart(item)}>
                          <Plus className="mr-2 h-4 w-4" />
                          Add
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredItems.length === 0 && (
                <Card>
                  <CardContent className="py-8 text-center">
                    <p className="text-muted-foreground">
                      No items available in this category
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>

        {/* Cart & Orders */}
        <div className="space-y-4">
          {/* Cart */}
          <Card>
            <CardHeader>
              <CardTitle>Your Cart</CardTitle>
              <CardDescription>{cartItemCount} items</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">
                  Your cart is empty
                </p>
              ) : (
                <>
                  <div className="space-y-2">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between border-b pb-2"
                      >
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            ${item.price.toFixed(2)} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-6 w-6 bg-transparent"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">
                            {item.quantity}
                          </span>
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-6 w-6 bg-transparent"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-6 w-6 text-destructive"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex items-center justify-between font-bold">
                      <span>Total:</span>
                      <span className="text-lg text-primary">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <Button className="w-full" onClick={placeOrder}>
                    Place Order
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">
                  No orders yet
                </p>
              ) : (
                <div className="space-y-2">
                  {orders.slice(0, 3).map((order) => (
                    <div key={order.id} className="rounded-lg border p-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          ${order.totalAmount.toFixed(2)}
                        </span>
                        <Badge
                          variant={
                            order.status === "delivered"
                              ? "default"
                              : order.status === "ready"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {order.items.length} items
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default StationeryOrdering;
