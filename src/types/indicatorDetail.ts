export interface SerieValue {
  fecha: string;
  valor: number;
}

export interface IndicadorDetalle {
  version: string;
  autor: string;
  codigo: string;
  nombre: string;
  unidad_medida: string;
  fecha: string;
  valor: number;
  serie: SerieValue[];
}

export interface IndicatorDetailState {
  detail: IndicadorDetalle | null;
  loading: boolean;
  error: string | null;
}
