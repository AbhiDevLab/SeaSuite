"use client"

import { useEffect, useMemo, useState } from "react"
import { collection, addDoc, getDocs, updateDoc, doc, deleteDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useToast } from "@/hooks/use-toast"
import { logger } from "@/lib/logger"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type InventoryItem = {
  id: string
  sku: string
  name: string
  stock: number
  threshold: number
  unit: string
  dept: string
}

const UNITS = ["pcs", "kg", "ltr", "box"]
const DEPARTMENTS = ["kitchen", "stationery", "facility"]

export default function InventoryManager() {
  const [items, setItems] = useState<InventoryItem[]>([])
  const [filterDept, setFilterDept] = useState<string>("all")
  const [form, setForm] = useState({ sku: "", name: "", stock: "0", threshold: "10", unit: "pcs", dept: "kitchen" })
  const { toast } = useToast()

  useEffect(() => {
    loadItems()
  }, [])

  const loadItems = async () => {
    try {
      const snap = await getDocs(collection(db, "inventory"))
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as InventoryItem[]
      setItems(data)
    } catch (e: any) {
      logger.error("Failed to load inventory", { error: e.message })
      toast({ title: "Error", description: "Failed to load inventory", variant: "destructive" })
    }
  }

  const addItem = async () => {
    try {
      const payload = {
        sku: form.sku.trim(),
        name: form.name.trim(),
        stock: Number.parseFloat(form.stock) || 0,
        threshold: Number.parseFloat(form.threshold) || 0,
        unit: form.unit,
        dept: form.dept,
      }
      const ref = await addDoc(collection(db, "inventory"), payload)
      setForm({ sku: "", name: "", stock: "0", threshold: "10", unit: "pcs", dept: "kitchen" })
      toast({ title: "Added", description: `Item ${payload.name} added` })
      logger.logItemManagement("admin", "ADD_ITEM", ref.id, payload.dept)
      loadItems()
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" })
    }
  }

  const updateStock = async (id: string, delta: number) => {
    try {
      const item = items.find((i) => i.id === id)!
      const newStock = Math.max(0, item.stock + delta)
      await updateDoc(doc(db, "inventory", id), { stock: newStock })
      toast({ title: "Stock updated", description: `${item.name}: ${newStock} ${item.unit}` })
      loadItems()
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" })
    }
  }

  const removeItem = async (id: string) => {
    try {
      const item = items.find((i) => i.id === id)
      await deleteDoc(doc(db, "inventory", id))
      toast({ title: "Removed", description: `${item?.name} removed` })
      loadItems()
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" })
    }
  }

  const filtered = useMemo(
    () => (filterDept === "all" ? items : items.filter((i) => i.dept === filterDept)),
    [items, filterDept]
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Inventory Management</h2>
        <p className="text-muted-foreground">Track and manage stock across departments</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add Item</CardTitle>
          <CardDescription>Create a new inventory item</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-6">
            <div className="space-y-2 md:col-span-2">
              <Label>SKU</Label>
              <Input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Stock</Label>
              <Input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Threshold</Label>
              <Input
                type="number"
                value={form.threshold}
                onChange={(e) => setForm({ ...form, threshold: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Unit</Label>
              <Select value={form.unit} onValueChange={(v) => setForm({ ...form, unit: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {UNITS.map((u) => (
                    <SelectItem key={u} value={u}>
                      {u}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Department</Label>
              <Select value={form.dept} onValueChange={(v) => setForm({ ...form, dept: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DEPARTMENTS.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={addItem}>Add</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex items-center justify-between sm:flex-row">
          <div>
            <CardTitle>Inventory</CardTitle>
            <CardDescription>All items</CardDescription>
          </div>
          <div className="w-40">
            <Select value={filterDept} onValueChange={setFilterDept}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All departments</SelectItem>
                {DEPARTMENTS.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Dept</TableHead>
                  <TableHead className="text-right">Stock</TableHead>
                  <TableHead className="text-right">Threshold</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow key={item.id} className={item.stock <= item.threshold ? "bg-red-50 dark:bg-red-950/20" : ""}>
                    <TableCell>{item.sku}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.dept}</TableCell>
                    <TableCell className="text-right">{item.stock}</TableCell>
                    <TableCell className="text-right">{item.threshold}</TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="outline" size="sm" onClick={() => updateStock(item.id, -1)}>
                        -1
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => updateStock(item.id, 1)}>
                        +1
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => removeItem(item.id)}>
                        Remove
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


