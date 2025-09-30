import React, { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { 
  rentPaymentService, 
  propertyService, 
  tenantService 
} from '../../utils/localStorage';
import { RentPayment, Property } from '../../types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Table from '../../components/ui/Table';
import RentPaymentForm from './RentPaymentForm';
import { Plus, Download, Send, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { jsPDF } from 'jspdf';

const RentsList: React.FC = () => {
  const [rentPayments, setRentPayments] = useState<RentPayment[]>(
    rentPaymentService.getAll()
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState<RentPayment | null>(null);
  const [filterMonth, setFilterMonth] = useState<number>(new Date().getMonth());
  const [filterYear, setFilterYear] = useState<number>(new Date().getFullYear());
  
  const properties = propertyService.getAll();
  
  // Filter payments by month and year
  const filteredPayments = useMemo(() => {
    return rentPayments.filter(
      payment => payment.month === filterMonth && payment.year === filterYear
    );
  }, [rentPayments, filterMonth, filterYear]);
  
  const handleAddPayment = () => {
    setEditingPayment(null);
    setIsModalOpen(true);
  };
  
  const handleEditPayment = (payment: RentPayment) => {
    setEditingPayment(payment);
    setIsModalOpen(true);
  };
  
  const handleSavePayment = (payment: RentPayment) => {
    if (editingPayment) {
      const updated = rentPaymentService.update(payment);
      if (updated) {
        toast.success('Paiement mis à jour avec succès');
      } else {
        toast.error('Erreur lors de la mise à jour du paiement');
      }
    } else {
      rentPaymentService.add(payment);
      toast.success('Paiement ajouté avec succès');
    }
    
    setRentPayments(rentPaymentService.getAll());
    setIsModalOpen(false);
  };
  
  const handleGenerateReceipt = (payment: RentPayment) => {
    const property = propertyService.getById(payment.propertyId);
    if (!property) {
      toast.error('Logement introuvable');
      return;
    }
    
    const tenant = property.tenantId ? tenantService.getById(property.tenantId) : null;
    if (!tenant) {
      toast.error('Locataire introuvable');
      return;
    }
    
    // Create PDF
    const doc = new jsPDF();
    const date = new Date(payment.year, payment.month);
    
    // Add content to PDF
    doc.setFontSize(20);
    doc.text('Quittance de Loyer', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Période : ${format(date, 'MMMM yyyy', { locale: fr })}`, 20, 40);
    doc.text('Propriétaire :', 20, 50);
    doc.text('Société de Gestion Locative', 30, 60);
    
    doc.text('Locataire :', 20, 80);
    doc.text(`${tenant.firstName} ${tenant.lastName}`, 30, 90);
    doc.text(`${tenant.address}`, 30, 100);
    
    doc.text('Logement :', 20, 120);
    doc.text(`${property.name}`, 30, 130);
    doc.text(`Surface : ${property.area} m²`, 30, 140);
    
    doc.text('Paiement :', 20, 160);
    doc.text(`Loyer : ${payment.rentAmount} €`, 30, 170);
    doc.text(`Charges : ${payment.expenseAmount} €`, 30, 180);
    doc.text(`Total : ${payment.rentAmount + payment.expenseAmount} €`, 30, 190);
    
    if (payment.paymentDate) {
      doc.text(`Date de paiement : ${format(new Date(payment.paymentDate), 'dd/MM/yyyy', { locale: fr })}`, 30, 200);
    }
    
    doc.text('Pour valoir ce que de droit.', 20, 220);
    doc.text(`Fait le ${format(new Date(), 'dd/MM/yyyy', { locale: fr })}`, 20, 230);
    
    // Save PDF
    doc.save(`quittance_${tenant.lastName}_${format(date, 'MM_yyyy')}.pdf`);
    toast.success('Quittance générée avec succès');
  };
  
  const handleMarkAsPaid = (payment: RentPayment) => {
    if (payment.status === 'paid') return;
    
    const updated = rentPaymentService.update({
      ...payment,
      status: 'paid',
      paymentDate: new Date().toISOString().split('T')[0]
    });
    
    if (updated) {
      setRentPayments(rentPaymentService.getAll());
      toast.success('Paiement marqué comme payé');
    } else {
      toast.error('Erreur lors de la mise à jour du paiement');
    }
  };
  
  const handleSendReminder = (payment: RentPayment) => {
    const property = propertyService.getById(payment.propertyId);
    if (!property || !property.tenantId) {
      toast.error('Logement ou locataire introuvable');
      return;
    }
    
    const tenant = tenantService.getById(property.tenantId);
    if (!tenant) {
      toast.error('Locataire introuvable');
      return;
    }
    
    // This would typically send an email via an API
    // For demonstration, we'll just show a success message
    toast.success(`Rappel envoyé à ${tenant.email}`);
  };
  
  // Generate months for dropdown
  const months = [];
  for (let i = 0; i < 12; i++) {
    const date = new Date(2024, i, 1);
    months.push({
      value: i,
      label: format(date, 'MMMM', { locale: fr })
    });
  }
  
  // Generate years for dropdown
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear - 2; i <= currentYear + 2; i++) {
    years.push({
      value: i,
      label: i.toString()
    });
  }
  
  const columns = [
    { 
      header: 'Logement', 
      accessor: (payment: RentPayment) => {
        const property = propertyService.getById(payment.propertyId);
        return property ? property.name : 'Inconnu';
      } 
    },
    { 
      header: 'Locataire', 
      accessor: (payment: RentPayment) => {
        const property = propertyService.getById(payment.propertyId);
        if (!property || !property.tenantId) return 'Non assigné';
        
        const tenant = tenantService.getById(property.tenantId);
        return tenant ? `${tenant.firstName} ${tenant.lastName}` : 'Inconnu';
      } 
    },
    { header: 'Loyer', accessor: (payment: RentPayment) => `${payment.rentAmount} €` },
    { header: 'Charges', accessor: (payment: RentPayment) => `${payment.expenseAmount} €` },
    { 
      header: 'Statut', 
      accessor: (payment: RentPayment) => {
        const statusStyle = payment.status === 'paid'
          ? 'bg-green-100 text-green-800'
          : 'bg-red-100 text-red-800';
        
        return (
          <span className={`px-2 py-1 rounded-full text-xs ${statusStyle}`}>
            {payment.status === 'paid' ? 'Payé' : 'Impayé'}
          </span>
        );
      } 
    },
    { 
      header: 'Date paiement', 
      accessor: (payment: RentPayment) => {
        return payment.paymentDate 
          ? format(new Date(payment.paymentDate), 'dd/MM/yyyy', { locale: fr })
          : '-';
      } 
    },
    {
      header: 'Actions',
      accessor: (payment: RentPayment) => (
        <div className="flex space-x-2">
          {payment.status === 'paid' ? (
            <Button
              variant="success"
              size="sm"
              onClick={() => handleGenerateReceipt(payment)}
            >
              <Download size={16} className="mr-1" /> Quittance
            </Button>
          ) : (
            <>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleMarkAsPaid(payment)}
              >
                <CheckCircle size={16} className="mr-1" /> Marquer payé
              </Button>
              <Button
                variant="warning"
                size="sm"
                onClick={() => handleSendReminder(payment)}
              >
                <Send size={16} className="mr-1" /> Rappel
              </Button>
            </>
          )}
        </div>
      ),
    },
  ];

  // Calculate total for the current month
  const totals = useMemo(() => {
    const totalRent = filteredPayments.reduce((sum, p) => sum + p.rentAmount, 0);
    const totalExpenses = filteredPayments.reduce((sum, p) => sum + p.expenseAmount, 0);
    const totalPaid = filteredPayments
      .filter(p => p.status === 'paid')
      .reduce((sum, p) => sum + p.rentAmount + p.expenseAmount, 0);
    const totalUnpaid = filteredPayments
      .filter(p => p.status === 'unpaid')
      .reduce((sum, p) => sum + p.rentAmount + p.expenseAmount, 0);
    
    return { totalRent, totalExpenses, totalPaid, totalUnpaid };
  }, [filteredPayments]);
  
  // Function to generate payment entries for all properties
  const generateMonthlyEntries = () => {
    // Check if entries already exist for this month/year
    const existingEntries = rentPaymentService.getByMonthYear(filterMonth, filterYear);
    const existingPropertyIds = new Set(existingEntries.map(e => e.propertyId));
    
    // Create entries for properties that don't have one
    let entriesCreated = 0;
    
    properties.forEach(property => {
      if (!existingPropertyIds.has(property.id)) {
        // Create a new payment entry
        rentPaymentService.add({
          propertyId: property.id,
          month: filterMonth,
          year: filterYear,
          rentAmount: property.area * 10, // Example: 10€ per m²
          expenseAmount: property.area * 1, // Example: 1€ per m² for expenses
          status: 'unpaid',
          paymentDate: null
        });
        entriesCreated++;
      }
    });
    
    if (entriesCreated > 0) {
      setRentPayments(rentPaymentService.getAll());
      toast.success(`${entriesCreated} nouveaux loyers générés`);
    } else {
      toast.info('Tous les loyers pour cette période existent déjà');
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Suivi des loyers</h2>
        <div className="flex space-x-2">
          <Button variant="secondary" onClick={generateMonthlyEntries}>
            Générer les loyers du mois
          </Button>
          <Button onClick={handleAddPayment}>
            <Plus size={20} className="mr-2" /> Ajouter un paiement
          </Button>
        </div>
      </div>
      
      <Card>
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div>
            <label htmlFor="month" className="block text-sm font-medium text-gray-700 mb-1">
              Mois
            </label>
            <select
              id="month"
              className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filterMonth}
              onChange={(e) => setFilterMonth(Number(e.target.value))}
            >
              {months.map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
              Année
            </label>
            <select
              id="year"
              className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filterYear}
              onChange={(e) => setFilterYear(Number(e.target.value))}
            >
              {years.map((year) => (
                <option key={year.value} value={year.value}>
                  {year.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex-1 flex justify-end space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Total payé</p>
              <p className="text-lg font-bold text-green-600">{totals.totalPaid} €</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Total impayé</p>
              <p className="text-lg font-bold text-red-600">{totals.totalUnpaid} €</p>
            </div>
          </div>
        </div>
        
        <Table
          columns={columns}
          data={filteredPayments}
          keyExtractor={(item) => item.id}
          emptyMessage="Aucun paiement pour cette période"
        />
      </Card>
      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4">
              {editingPayment ? 'Modifier le paiement' : 'Ajouter un paiement'}
            </h3>
            <RentPaymentForm
              payment={editingPayment}
              onSave={handleSavePayment}
              onCancel={() => setIsModalOpen(false)}
              properties={properties}
              month={filterMonth}
              year={filterYear}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default RentsList;