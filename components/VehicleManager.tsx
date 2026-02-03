
import React, { useState } from 'react';
/* Added missing Truck and X icons to the lucide-react imports */
import { Plus, Trash2, Search, Filter, Truck, X } from 'lucide-react';
import { Vehicle } from '../types';

interface VehicleManagerProps {
  vehicles: Vehicle[];
  setVehicles: React.Dispatch<React.SetStateAction<Vehicle[]>>;
}

const VehicleManager: React.FC<VehicleManagerProps> = ({ vehicles, setVehicles }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [newVehicle, setNewVehicle] = useState<Vehicle>({
    plate: '',
    driver: '',
    model: '',
    oilType: '',
    wheelRef: '',
    notes: ''
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVehicle.plate) return;
    
    if (vehicles.find(v => v.plate === newVehicle.plate)) {
      alert("A vehicle with this plate already exists!");
      return;
    }

    setVehicles([...vehicles, newVehicle]);
    setNewVehicle({
      plate: '',
      driver: '',
      model: '',
      oilType: '',
      wheelRef: '',
      notes: ''
    });
    setIsAdding(false);
  };

  const removeVehicle = (plate: string) => {
    if (confirm(`Are you sure you want to remove vehicle ${plate}?`)) {
      setVehicles(vehicles.filter(v => v.plate !== plate));
    }
  };

  const filteredVehicles = vehicles.filter(v => 
    v.plate.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.model.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text"
            placeholder="Search by plate, driver, or model..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center justify-center gap-2 px-6 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
        >
          {isAdding ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {isAdding ? 'Cancel' : 'Add Vehicle'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="text-lg font-bold text-slate-900 mb-6">New Vehicle Registration</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">License Plate (ID) *</label>
              <input 
                required
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="ABC-1234"
                value={newVehicle.plate}
                onChange={(e) => setNewVehicle({...newVehicle, plate: e.target.value.toUpperCase()})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Designated Driver</label>
              <input 
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="John Doe"
                value={newVehicle.driver}
                onChange={(e) => setNewVehicle({...newVehicle, driver: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Vehicle Model</label>
              <input 
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Toyota Hilux 2023"
                value={newVehicle.model}
                onChange={(e) => setNewVehicle({...newVehicle, model: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Oil Type</label>
              <input 
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="5W-30 Synthetic"
                value={newVehicle.oilType}
                onChange={(e) => setNewVehicle({...newVehicle, oilType: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Wheel Reference</label>
              <input 
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="265/65R17"
                value={newVehicle.wheelRef}
                onChange={(e) => setNewVehicle({...newVehicle, wheelRef: e.target.value})}
              />
            </div>
            <div className="space-y-2 lg:col-span-1">
              <label className="text-sm font-semibold text-slate-700">Additional Notes</label>
              <textarea 
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                rows={1}
                placeholder="Service due soon..."
                value={newVehicle.notes}
                onChange={(e) => setNewVehicle({...newVehicle, notes: e.target.value})}
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button type="submit" className="px-8 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
              Save Vehicle
            </button>
          </div>
        </form>
      )}

      {/* Vehicle Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredVehicles.map((vehicle) => (
          <div key={vehicle.plate} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold">
                  {vehicle.plate.slice(0, 2)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 leading-none">{vehicle.plate}</h4>
                  <p className="text-xs text-slate-500 mt-1 uppercase font-medium">{vehicle.model || 'Unknown Model'}</p>
                </div>
              </div>
              <button 
                onClick={() => removeVehicle(vehicle.plate)}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Driver</p>
                  <p className="text-sm font-medium text-slate-700 truncate">{vehicle.driver || 'Unassigned'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Oil Type</p>
                  <p className="text-sm font-medium text-slate-700 truncate">{vehicle.oilType || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Wheels</p>
                  <p className="text-sm font-medium text-slate-700 truncate">{vehicle.wheelRef || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Status</p>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800">
                    Active
                  </span>
                </div>
              </div>
              {vehicle.notes && (
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 italic">"{vehicle.notes}"</p>
                </div>
              )}
            </div>
          </div>
        ))}
        {filteredVehicles.length === 0 && (
          <div className="col-span-full py-16 flex flex-col items-center justify-center text-slate-400">
            <Truck className="w-16 h-16 mb-4 opacity-10" />
            <p className="text-lg font-medium">No vehicles found</p>
            <p className="text-sm">Add your first vehicle or adjust your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleManager;
