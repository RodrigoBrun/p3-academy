Tablas

Modelos (Id Pk, Nombre, Codigo, Descripcion)
CantidadeParte (ModeloId Pk FK, ParteId Pk Fk, Cantidad)
Partes (Id Pk, Nombre, Precio)
Ordenes (Id Pk, Fecha, ModeloId FK, Cantidad, GerenteId FK, Cumplio) 
Gerentes (Id Pk, Numero, Nombre)


En AppSettings.Json
"ConnectionStrings": {
    "ExamenDB": "Server=(local)\\Ssrver1;Database=SCSA;Integrated Security=True;"
}


Controlador
public class GerenteController(): ControllerBase
{
	private IAlta<GerenteDto> _alta;
	public GerenteController (IAlta<GerenteDto> alta)
	{
		_alta = alta;
	}

	[HttpPost]
	public IActionResult Create ([FromBody]GerenteDto gerente)
	{
		try
		{
			GerenteDto gerenteNuevo = _alta.Ejecutar(gerente);
			return CreateAtAction(NameOff(GetById), new {id = gerenteNuevo.id}, gerenteNuevo) // esta es la mejor
			return StatusCode(201,gerenteNuevo) // si no me acuerdo de la primera plan base
			return OK(); // esto esta mal y seria el plan C .. no me acuerdo de nada
		} 
		catch (LogicaNegocioException e)
		{
			return StatusCode(400, new {e.Message});
		}	
		catch (Exception)
		{
			return StatusCode(500, new {Message = "Hubo un problema"});
		}		
	}

}



Caso de Uso
public class AltaGerente(): IAlta<GerenteDto>
{
	private IRepositorioGerente _repo;
	public AltaGerente(IRepositorioGerente repo)
	{
		_repo = repo;
	}
	
	public GerenteDto Ejecutar(GerenteDto gerente)
	{
		if gerente == null
		   throw new LogicaNegocioException("No tiene informacion");
		Gerente nuevo = GerenteMapper.DesdeDto(gerente);
		_repo.Add(nuevo);		
		return GerenteMapper.DesdeEntidad(nuevo);
	}
	
}



Repositorio
public class RepositorioGerente(): IRepositorioGerente
{
	private DbContex _contex;
	public RepositorioGerente (DbContex contex)
	{
		return _contex = contex;
	}
	
	public void Add(Gerente gerente)
	{
		if gerente == null
			throw new LogicaNegocioException("No tiene informacion");
			
		_contex.Gerentes.Add(gerente);
		_contex.SaveChange();
	}	
	
}


Dada un id de parte, obtener todos los modelos que contienen esa parte. Deberán estar
ordenados por nombre ascendente y luego por código descendente (15 puntos)

public IEnumerable<Modelo> ListadoA (int parteId)
{
	return _contex.Modelos
	              .Where(m => m.CantidadPartes.Any(c => c.ParteId == parteId))
				  .OrderBy(m => m.Nombre)
				  .ThenByDescending(m => m.Codigo)
				  .ToList();
	
}


public IEnumerable<Modelo> ListadoA (int parteId)
{
	return _contex.Partes
	              .Where(p => p.ParteId == parteId))
				  .Select(p => p.CantidadesPartes.Modelo)
				  .Distinct()
				  .OrderBy(m => m.Nombre)
				  .ThenByDescending(m => m.Codigo)
				  .ToList();
	
}



Dadas dos fechas y un gerente, obtener todos los modelos fabricados entre esas fechas y cuya
fabricación haya sido ordenada por ese gerente. (15 puntos).

public IEnumerable<Modelo> ListadoB (Datetime desde, DateTime hasta, int gerenteId)
{
	return _contex.Modelos
				  .Where(m => m.Ordenes.Any(o => o.Gerente.id == gerenteId &&
				                                 o.Fecha > desde &&
												 o.Fecha < hasta) 
				.ToList();							 
}

public IEnumerable<Modelo> ListadoB (Datetime desde, DateTime hasta, int gerenteId)
{
	
	return _contex.Ordenes 
	              .Where(o => o.Gerente.id == gerenteId &&
				              o.Fecha > desde &&
							  o.Fecha < hasta)
				  .Select(o => o.Modelo)
                  .Distinct()				  
	              .ToList();	
}

Escriba el método de acción de un controlador WebAPI para realizar la baja de un modelo. Se
deberá incluir en la implementación el código de estado retornado en los diferentes casos y
deberán respetar el protocolo REST. (10 puntos) 


Indique la url, el verbo HTTP para hacer el crud de Modelo ejemplo con el id 5

Para recuperar el modelo 5
URL		localhost/Modelos/5
Verbo	HttpGet

Para recuperar todos los modelos
URL		localhost/Modelos
Verbo	HttpGet


Para borrar
URL		localhost/Modelos/5
Verbo	HttpDelete


Para crear un nuevo
URL		localhost/Modelos
Verbo   HttpPost
Body
{
	"Nombre": "batidora",
	"Codigo": "BATEL12345",
	"Descripcion": "Batidora del Batman para el desayuno"	
}

Para modificar todo el objeto
URL 	localhost/Modelos/5
Verbo	HttpPut
Body
{
	"Nombre": "batidora Modelo",
	"Codigo": "BATEL12345",
	"Descripcion": "Batidora del Batman para el desayuno"	
}

Para modificar solo un atributo del objeto
URL 	localhost/Modelos/5
Verbo 	HttpPatch
{
	"Nombre": "batidora Nueva Modelo"
}

Modelos (Id Pk, Nombre, Codigo, Descripcion)




¿Qué significa que la WebAPI retorne un status code 404 al intentar acceder al endpoint del
punto a.? (2 puntos)

404 - NotFound - No esta el modelo

¿Qué status code debería devolver la WebAPI en el caso de que reciba datos inválidos para la
modificación? (2 puntos)

400

