import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { useAppSelector } from "@/hooks/hooks";
import {
  createTransaction,
  deleteTransaction,
  fetchTransactions
} from "@/slices/transactionSlice";
import { type AppDispatch } from "@/store";
import {
  Activity,
  ArrowDownCircle,
  ArrowUpCircle,
  Plus,
  Trash,
  TrendingDown,
  TrendingUp,
  Wallet
} from "lucide-react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

export default function Expanse() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    text: "",
    amount: ""
  });

  const dispatch = useDispatch<AppDispatch>();
  const { items, status } = useAppSelector((state) => state.transactions);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTransactions());
    }
  }, [status, dispatch]);

  const handleDeleteTransaction = async (id: number) => {
    try {
      await dispatch(deleteTransaction(id));
      toast.success("Transaction supprimée !");
      dispatch(fetchTransactions());
    } catch (error) {
      console.error("Erreur de suppression", error);
    }
  };

  const amounts = items.map((item) => Number(item.amount) || 0);
  const balance = amounts.reduce((acc, item) => acc + item, 0) || 0;
  const incomes =
    amounts.filter((item) => item > 0).reduce((acc, item) => acc + item, 0) || 0;
  const expenses =
    amounts.filter((item) => item < 0).reduce((acc, item) => acc + item, 0) || 0;
  const ratio =
    incomes > 0 ? Math.min((Math.abs(expenses) / incomes) * 100, 100) : 0;

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.text.trim() || !formData.amount.trim()) return;

    try {
      const apiData = {
        text: formData.text,
        amount: Number(formData.amount)
      };
      await dispatch(createTransaction(apiData)).unwrap();
      toast.success("Transaction ajoutée");
      setIsDialogOpen(false);
      setFormData({ text: "", amount: "" });
      dispatch(fetchTransactions());
    } catch (error) {
      console.log(error);
      toast.error("Erreur d'ajout");
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl flex flex-col gap-6 p-4 sm:p-6 mt-20">
      {/* Section Solde */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border-2 border-amber-400/50 border-dashed bg-amber-400/50 p-4 sm:p-5">
        <div className="flex flex-col items-start gap-1">
          <Badge variant="secondary">
            <Wallet className="h-4 w-4" />
            Votre solde
          </Badge>
          <div className="text-2xl sm:text-3xl font-semibold">
            {balance.toFixed(2)} FCFA
          </div>
        </div>

        <div className="flex flex-col items-start gap-1">
          <Badge variant="secondary" className="bg-green-500 text-white dark:bg-green-600">
            <ArrowUpCircle className="h-4 w-4" />
            Revenus
          </Badge>
          <div className="text-2xl sm:text-3xl font-semibold">
            {incomes.toFixed(2)} FCFA
          </div>
        </div>

        <div className="flex flex-col items-start gap-1">
          <Badge variant="destructive">
            <ArrowDownCircle className="h-4 w-4" />
            Dépenses
          </Badge>
          <div className="text-2xl sm:text-3xl ">
            {expenses.toFixed(2)} FCFA
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="rounded-2xl border-2 border-amber-400/50 border-dashed bg-amber-400/50 p-4 sm:p-5">
        <div className="flex justify-between items-center mb-2">
          <Badge variant="secondary">
            <Activity className="h-4 w-4" />
            Dépenses vs Revenus
          </Badge>
          <div>{ratio.toFixed(0)} %</div>
        </div>

        <Progress value={ratio} max={100} />
      </div>

      {/* Bouton d'ajout */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button className="w-full sm:w-auto bg-emerald-400 hover:bg-green-700 text-white font-bold">
            <Plus className="font-bold" />
            Nouvelle transaction
          </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Nouvelle transaction</DialogTitle>
              <DialogDescription>
                Entrez les détails de votre transaction ici
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Label htmlFor="text">Description de la transaction</Label>
                <Input
                  id="text"
                  name="text"
                  value={formData.text}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="amount">Montant</Label>
                <Input
                  id="amount"
                  name="amount"
                  type="number"
                  value={formData.amount}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <DialogFooter className="mt-5 flex justify-between">
              <DialogClose asChild>
                <Button variant="outline">Annuler</Button>
              </DialogClose>
              <Button type="submit">Enregistrer</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Tableau responsive */}
      <div className="overflow-x-auto rounded-2xl border-2 border-amber-400/50 border-dashed bg-amber-400/20">
        <Table>
          <TableCaption>Liste de vos dépenses.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Montant</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item, index) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                <TableCell>{item.text}</TableCell>
                <TableCell className="flex items-center gap-2">
                  {item.amount > 0 ? (
                    <TrendingUp className="text-green-500 w-5 h-5" />
                  ) : (
                    <TrendingDown className="text-red-500 w-5 h-5" />
                  )}
                  {item.amount > 0 ? `+ ${item.amount}` : `${item.amount}`}
                </TableCell>
                <TableCell>{formatDate(item.created_at)}</TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteTransaction(item.id)}
                  >
                    <Trash className="w-4 h-4 text-red-500" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
