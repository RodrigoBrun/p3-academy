const modules = [
 ['letra','Interpretar letras','Detectar entidades, requisitos y tipos de retorno.','01'],
 ['uml','UML conceptual','Multiplicidad, navegación, herencia y Value Objects.','02'],
 ['ef','Entity Framework','Tablas, claves, DbContext y configuración.','03'],
 ['repo','Interfaces y repositorios','CRUD, contratos e inyección del contexto.','04'],
 ['cu','Casos de uso','DTO, Mapper, validaciones y excepciones.','05'],
 ['mvc','MVC','Acciones GET y POST, vistas y redirecciones.','06'],
 ['api','Web API y REST','CRUD, rutas, JSON y estados HTTP.','07'],
 ['linq','LINQ to Entities','Filtrar, proyectar, ordenar, relaciones y herencia.','08'],
 ['di','Inyección y configuración','Program.cs, dependencias y connection strings.','09'],
 ['jwt','HttpClient y JWT','Consumir endpoints y autenticarse.','10']
];
const lessons={
 letra:[['Primero leé el verbo','Obtener todos → colección; obtener uno → entidad (o DTO según capa); alta/baja/modificación → comando, con retorno según contrato.'],['Subrayá las restricciones','Número único, fechas, orden, datos relacionados. Cada una debe aparecer en tu solución.'],['Pensá en capas','El controlador recibe; el caso de uso coordina; el repositorio consulta o persiste.']],
 uml:[['Multiplicidad','La multiplicidad junto a B dice cuántos B se relacionan con UN A. Una categoría puede contener 0..* productos; cada producto tiene 1 categoría.'],['Muchos a muchos con atributo','Modelo y Parte necesitan CantidadParte, porque cantidad pertenece a la relación y no a una sola entidad.'],['Herencia y composición','Mantenimiento y Reparación son tipos de Trabajo (generalización). Composición exige dependencia de ciclo de vida; una herramienta reutilizable no es parte compuesta del trabajo.'],['Value Object','VoCodigo encapsula la validación del código, no tiene identidad propia. En EF se puede mapear como owned o complejo, según configuración.']],
 ef:[['Tablas y claves','Las entidades tienen PK. Una relación uno a muchos coloca la FK en el lado muchos. Una muchos a muchos suele necesitar tabla puente.'],['Herencia','EF Core usa TPH por defecto: una tabla de Trabajos con Discriminator y columnas específicas que pueden ser nulas. TPT/TPC requieren configuración.'],['Contexto','El DbContext contiene DbSet<T> de entidades y recibe DbContextOptions. El DbSet representa una colección consultable.'],['Navegación','Una FK es un valor (int CategoriaId); una navegación es la referencia Categoria o colección Productos. Include carga navegación; Where filtra.']],
 repo:[['Firma primero','Interfaz: IEnumerable<Producto> ObtenerPorCategoria(int categoriaId); No tiene cuerpo. Implementación: public, mismo retorno y parámetros, cuerpo entre llaves.'],['Constructor','private readonly AppContext _context; El constructor recibe AppContext context y asigna _context = context; no devuelve nada.'],['Persistir','Add, Remove y Update cambian el estado del contexto. SaveChanges() persiste. FindById o FirstOrDefault puede devolver null.'],['Validar duplicados','Any(p => p.Codigo == codigo) devuelve bool. El CU decide rechazar; un índice único protege también contra concurrencia.']],
 cu:[['Flujo de alta','Recibir DTO → validar → Mapper a entidad → repo.Add → retornar DTO si el contrato lo requiere. No se usa _context en el CU.'],['Baja','Recibir id → verificar existencia según contrato → repo.Remove(id). El controlador traduce excepciones en respuesta.'],['Modificar','Buscar entidad, verificar existencia, modificar datos permitidos y persistir. No reemplazar a ciegas el Id.']],
 mvc:[['MVC ≠ Web API','MVC hereda Controller. GET Create muestra View(); POST recibe DTO del formulario, valida ModelState, llama CU y redirige. No usar [FromBody] ni 201 como respuesta principal del MVC.'],['Errores','En error de negocio, agregar mensaje a ModelState y devolver View(dto). POST de formulario suele usar ValidateAntiForgeryToken.']],
 api:[['Elegí verbo y ruta','GET /api/productos o /api/productos/5; POST /api/productos; PUT y DELETE /api/productos/5. PATCH es modificación parcial.'],['Códigos','200 OK para lectura, 201 Created para alta, 204 No Content para baja/modificación sin cuerpo, 400 datos inválidos, 404 recurso inexistente, 409 conflicto, 500 error inesperado.'],['CreatedAtAction','return CreatedAtAction(nameof(GetById), new { id = nuevo.Id }, nuevo); exige una acción GET válida. [ApiController] y [Route("api/[controller]")] configuran el controlador.']],
 linq:[['Elegir origen','¿Qué devuelve la letra? Si devuelve Modelos, empezá en Modelos o proyectá desde una relación. Where conserva tipo; Select transforma; SelectMany aplana colecciones.'],['Any / FirstOrDefault','Any devuelve bool: dentro de Where expresa existencia. FirstOrDefault devuelve un elemento o null.'],['Orden','OrderBy ascendente, OrderByDescending descendente; ThenBy/ThenByDescending segundo criterio. Distinct elimina repeticiones según igualdad/traducción.'],['Relaciones y tipos','Include carga relaciones; OfType<Mantenimiento>() filtra derivados. Para año usá Fecha.Year o intervalo de fechas. Materializá con ToList() al final.']],
 di:[['Registrar contratos','builder.Services.AddScoped<IRepositorioProducto, RepositorioProducto>(); y el caso de uso correspondiente. El contenedor resuelve los constructores.'],['SQL Server','appsettings.json contiene ConnectionStrings. Instancia nombrada: Server=(local)\\\\Ssrver1 en JSON. Instancia por defecto: Server=.;. Integrated Security=True usa Windows.'],['Contexto','builder.Services.AddDbContext<AppContext>(options => options.UseSqlServer(builder.Configuration.GetConnectionString("ExamenDB")));']],
 jwt:[['Token Bearer','httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token); Usa System.Net.Http.Headers.'],['Respuestas','401 falta autenticación o token inválido; 403 autenticado pero sin permiso. No se pone el token en la URL.']]
};
const exercises=[];
const crit=(label,pattern,hint)=>({label,pattern,hint:hint||label});
const code=(id,module,title,prompt,solution,rules,level=3,extra={})=>({id,module,title,prompt,solution,rules,level,type:'code',...extra});
const quiz=(id,module,title,prompt,options,answer,explanation)=>({id,module,title,prompt,options,answer,solution:options[answer]+'\n'+explanation,level:1,type:'quiz',explanation});
const text=(id,module,title,prompt,solution,rules,extra={})=>({...code(id,module,title,prompt,solution,rules,3,extra),type:'text'});
const rx=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const c=(label,pattern,hint)=>crit(label,pattern,hint);
const r=(label,pattern,hint)=>crit(label,pattern,hint);
const add=(...e)=>exercises.push(...e);
const contains=(s)=>rx(s);
const q=(id,m,t,p,o,a,e)=>add(quiz(id,m,t,p,o,a,e));
q('q-return','letra','¿Uno o muchos?','Obtener todos los productos de una categoría. ¿Qué retorna la interfaz?', ['Producto','IEnumerable<Producto>','bool','void'],1,'Todos implica una colección; recibimos el identificador de la categoría.');
q('q-layer','repo','Responsabilidad','¿En qué capa se usa _context.Productos.Add(producto)?',['Controller MVC','Caso de uso','Repositorio EF','DTO'],2,'El repositorio implementa el acceso a datos; el CU usa su interfaz.');
q('q-dup','cu','Validación de duplicados','¿Qué consulta comprueba si existe otro empleado con un número dado?',['Select','OrderBy','Any','Include'],2,'Any devuelve true si al menos uno cumple la condición.');
q('q-fk','ef','Clave foránea','Una categoría tiene muchos productos. ¿Dónde va CategoriaId?',['En Categoria','En Producto','En ambas necesariamente','En ninguna'],1,'La FK va en el lado muchos.');
q('q-vo','uml','Código validado','El código de Modelo debe validar su formato sin que Modelo sea responsable. ¿Qué proponés?',['Una subclase de Modelo','Un Value Object Codigo','Un Controller','Una tabla de usuarios'],1,'Un VO encapsula valor y reglas, sin identidad independiente.');
q('q-inherit','uml','Tipos de trabajo','Mantenimiento tiene tiempo estimado; Reparación tiene costo estimado. Ambos son trabajos.',['Composición','Generalización/herencia','Relación muchos a muchos','Dos DTO'],1,'Son especializaciones de Trabajo.');
q('q-tph','ef','Mapeo de herencia','Con configuración por defecto, ¿cómo mapea EF Core una jerarquía Trabajo/Mantenimiento/Reparacion?',['Tres tablas obligatoriamente','Una tabla con discriminador (TPH)','Ninguna tabla','Un JSON obligatorio'],1,'TPH es la estrategia predeterminada.');
q('q-mvc','mvc','MVC o API','¿Qué respuesta es típica al completar un alta desde un formulario MVC?',['NoContent()','RedirectToAction(nameof(Index))','NotFound() siempre','CreatedAtAction() siempre'],1,'MVC redirige luego de un POST exitoso.');
q('q-rest','api','Baja REST','¿Qué respuesta usar al eliminar exitosamente sin cuerpo?',['201','400','204','404'],2,'204 significa éxito sin contenido.');
q('q-404','api','Recurso inexistente','DELETE /api/modelos/5 y el modelo 5 no existe.',['200','201','404','500'],2,'404 indica que el recurso solicitado no fue encontrado; también puede indicar una ruta inexistente.');
q('q-400','api','Datos inválidos','Un POST recibe datos inválidos. ¿Qué código suele corresponder?',['204','400','404','500'],1,'400 Bad Request. Un conflicto de unicidad también puede representarse con 409.');
q('q-jwt','jwt','Autenticación','¿En qué encabezado se envía el JWT?',['Content-Type','Authorization','Accept','Host'],1,'Authorization: Bearer <token>.');
q('q-any','linq','Existencia en colección','¿Qué expresión filtra modelos que contienen una parte?',['m.Partes.Any(p => p.Id == id)','m.Partes.Select(p => p.Id)','m.Partes.OrderBy(p => p.Id)','m.Partes.ToList()'],0,'Any devuelve bool y se puede utilizar dentro de Where.');
q('q-selectmany','linq','Aplanar','Una lista de trabajos contiene una colección de herramientas por trabajo. ¿Qué método aplana todas las herramientas?',['Select','SelectMany','Include','FirstOrDefault'],1,'SelectMany produce una secuencia plana.');
q('q-incl','linq','Cargar datos relacionados','¿Qué método carga la navegación Herramientas al consultar Trabajos?',['Where','Distinct','Include','Any'],2,'Include hace carga anticipada de la navegación.');
q('q-di','di','Dependencias','¿Qué registro asocia una interfaz de repo con su implementación por solicitud?',['AddScoped<IRepo, Repo>()','SaveChanges()','AddDbSet()','new IRepo()'],0,'Scoped comparte instancia durante una solicitud.');
q('q-save','repo','Persistencia','Después de _context.Productos.Add(producto), ¿qué falta para persistir?',['ToList()','SaveChanges()','Include()','FirstOrDefault()'],1,'Add registra la entidad, SaveChanges guarda los cambios.');
q('q-map','cu','Mapper','¿Para qué sirve ProductoMapper.DesdeDto(dto)?',['Configurar SQL','Transformar DTO a entidad','Devolver una View','Generar JWT'],1,'El Mapper convierte representaciones entre capas.');
q('q-nav','ef','Navegación','¿Cuál es una propiedad de navegación?',['int CategoriaId','string Nombre','Categoria Categoria','decimal Precio'],2,'La navegación referencia otra entidad; CategoriaId es la FK.');
q('q-sort','linq','Segundo orden','Ordenar nombre ascendente y código descendente.',['OrderBy(x=>x.Nombre).OrderByDescending(x=>x.Codigo)','OrderBy(x=>x.Nombre).ThenByDescending(x=>x.Codigo)','Where(x=>x.Nombre)','Select(x=>x.Codigo)'],1,'ThenByDescending conserva el primer criterio.');
q('q-method','letra','Qué recibe y devuelve','Obtener un obrero por identificador. ¿Cuál firma del repo es apropiada?',['IEnumerable<Obrero> FindById()','void FindById(int id)','Obrero? FindById(int id)','int FindById(Obrero obrero)'],2,'Un identificador y un único resultado potencialmente nulo.');
q('q-unique','ef','Unicidad','¿Qué garantiza que dos altas concurrentes no guarden el mismo número?',['Any por sí solo','Índice único en la BD','Un DTO','Include'],1,'Any ayuda a validar, pero la base necesita una restricción única.');
const uml=(id,title,prompt,a,b,expected,explanation)=>({id,module:'uml',title,prompt,type:'uml',level:2,a,b,expected,solution:explanation});
add(uml('uml-cat','Categoría y producto','Una categoría puede tener cero o varios productos. Cada producto pertenece a una categoría. El producto conoce su categoría; la categoría no conoce sus productos.','Categoria','Producto',['1','0..*','B→A','Asociación'],'Categoria 1 — 0..* Producto; navegación Producto → Categoria.'),uml('uml-model','Modelo y cantidad','Cada CantidadParte pertenece a un Modelo; un modelo requiere una o varias CantidadParte. Modelo conoce sus cantidades y CantidadParte conoce Modelo. Usá asociación (no se afirma ciclo de vida).','Modelo','CantidadParte',['1','1..*','Ambas','Asociación'],'Modelo 1 — 1..* CantidadParte; navegación bidireccional.'),uml('uml-tool','Trabajo y herramienta','Un trabajo requiere una o más herramientas. Una herramienta puede usarse en cero o muchos trabajos. Solo Trabajo conoce sus herramientas.','Trabajo','Herramienta',['0..*','1..*','A→B','Asociación'],'Trabajo 0..* — 1..* Herramienta. Herramientas reutilizables, no composición.'),uml('uml-order','Pedido y línea','Un pedido contiene una o más líneas que no existen independientemente del pedido. Solo Pedido conoce sus líneas.','Pedido','LineaPedido',['1','1..*','A→B','Composición A'],'Composición con diamante negro en Pedido; 1 — 1..*.'));
function crud(entity,plural,key,description){
 const e=entity,p=plural,v=e.toLowerCase(),k=key, base='crud-'+v+'-';
 const field='Nombre'; const kt=k==='NumeroEmpleado'?'int':'string';
 add(code(base+'interface','repo','Contrato CRUD de '+e,`Escribí las firmas de la interfaz IRepositorio${e}: alta, baja por id, modificación, buscar por id y listar todos. Usá Add, Remove, Update, FindById y FindAll.`, `public interface IRepositorio${e}\n{\n    void Add(${e} ${v});\n    void Remove(int id);\n    void Update(${e} ${v});\n    ${e}? FindById(int id);\n    IEnumerable<${e}> FindAll();\n}`, [c('Alta',`void\\s+Add\\s*\\(\\s*${e}\\s+\\w+\\s*\\)\\s*;`),c('Baja','void\\s+Remove\\s*\\(\\s*int\\s+\\w+\\s*\\)\\s*;'),c('Modificación',`void\\s+Update\\s*\\(\\s*${e}\\s+\\w+\\s*\\)\\s*;`),c('Buscar',`${e}\\??\\s+FindById\\s*\\(\\s*int\\s+\\w+\\s*\\)\\s*;`),c('Listar',`(?:IEnumerable|IList|List|ICollection)\\s*<\\s*${e}\\s*>\\s+FindAll\\s*\\(\\s*\\)\\s*;`)],2));
 add(code(base+'add','repo','Alta de '+e,`Implementá el método Add(${e}) dentro de Repositorio${e}, con AppDbContext _context ya inyectado. Validá null y persistí.`, `public void Add(${e} ${v})\n{\n    if (${v} == null)\n        throw new ArgumentNullException(nameof(${v}));\n    _context.${p}.Add(${v});\n    _context.SaveChanges();\n}`, [c('Firma',`public\\s+void\\s+Add\\s*\\(\\s*${e}\\s+\\w+`),c('Validación de nulo','==\\s*null|is\\s+null|ThrowIfNull'),c('Agregar al DbSet',`\\.${p}\\.Add\\s*\\(|_context\\.Add\\s*\\(`),c('Persistir','\\.SaveChanges\\s*\\(\\s*\\)','Falta SaveChanges()')],2));
 add(code(base+'remove','repo','Baja de '+e,`Implementá Remove(int id) con _context ya inyectado. Buscá el registro, rechazá si no existe, eliminá y guardá.`, `public void Remove(int id)\n{\n    ${e}? ${v} = _context.${p}.Find(id);\n    if (${v} == null)\n        throw new KeyNotFoundException();\n    _context.${p}.Remove(${v});\n    _context.SaveChanges();\n}`, [c('Firma','public\\s+void\\s+Remove\\s*\\(\\s*int\\s+\\w+'),c('Buscar por ID','\\.Find\\s*\\(|FirstOrDefault\\s*\\(|FindById\\s*\\('),c('Tratar inexistencia','(?:==\\s*null|is\\s+null|\\?\\?\\s*throw)[\\s\\S]*throw|\\?\\?\\s*throw'),c('Eliminar','\\.Remove\\s*\\('),c('Persistir','\\.SaveChanges\\s*\\(')],3));
 add(code(base+'update','repo','Modificar '+e,`Implementá Update(${e}) con _context ya inyectado; validá nulo y guardá. El objeto representa una entidad existente.`, `public void Update(${e} ${v})\n{\n    ArgumentNullException.ThrowIfNull(${v});\n    _context.${p}.Update(${v});\n    _context.SaveChanges();\n}`, [c('Firma',`public\\s+void\\s+Update\\s*\\(\\s*${e}\\s+\\w+`),c('Validación','==\\s*null|is\\s+null|ThrowIfNull'),c('Actualizar','\\.Update\\s*\\(|EntityState\\.Modified'),c('Persistir','\\.SaveChanges\\s*\\(')],3));
 add(code(base+'find','repo','Buscar '+e+' por ID',`Implementá FindById(int id) del repo, usando _context.${p}. Si no existe, puede devolver null.`, `public ${e}? FindById(int id)\n{\n    return _context.${p}.FirstOrDefault(x => x.Id == id);\n}`, [c('Retorno de una entidad',`public\\s+${e}\\??\\s+FindById\\s*\\(\\s*int\\s+\\w+`),c('DbSet correcto',`_context\\.${p}`),c('Buscar un registro','\\.Find\\s*\\(|FirstOrDefault\\s*\\(|SingleOrDefault\\s*\\('),c('Retornar','\\breturn\\b|=>')],2));
 add(code(base+'list','repo','Listar '+p,`Implementá FindAll(), que devuelve todos los ${p} desde el contexto.`, `public IEnumerable<${e}> FindAll()\n{\n    return _context.${p}.ToList();\n}`, [c('Colección',`(?:IEnumerable|List|IList|ICollection)<\\s*${e}\\s*>\\s+FindAll`),c('DbSet',`_context\\.${p}`),c('Retorno','\\breturn\\b|=>')],2));
 add(code(base+'exists','linq','Unicidad de '+e,`Implementá bool ExistePor${k}(${kt} valor) (suponé ${k} de tipo ${kt}), usando Any en _context.${p}.`, `public bool ExistePor${k}(${kt} valor)\n{\n    return _context.${p}.Any(x => x.${k} == valor);\n}`, [c('Retorno booleano',`bool\\s+\\w+\\s*\\(\\s*${kt}`),c('Any','\\.Any\\s*\\('),c('Comparar propiedad',`\\.${k}\\s*==|==\\s*\\w+\\.${k}|\\.${k}\\.Equals`),c('DbSet',`_context\\.${p}`)],2));
 add(code(base+'cu','cu','Caso de uso: alta '+e,`Implementá Alta${e} : IAlta<${e}Dto>. El contrato retorna ${e}Dto. Inyectá IRepositorio${e}, validá dto, rechazá ${k} duplicado (ExistePor${k}), usá Mapper y guardá. Asumí ${k} de tipo ${kt} y Mapper estático.`, `public class Alta${e} : IAlta<${e}Dto>\n{\n    private readonly IRepositorio${e} _repo;\n    public Alta${e}(IRepositorio${e} repo)\n    {\n        _repo = repo;\n    }\n    public ${e}Dto Ejecutar(${e}Dto dto)\n    {\n        if (dto == null) throw new ArgumentNullException(nameof(dto));\n        if (_repo.ExistePor${k}(dto.${k}))\n            throw new InvalidOperationException("Duplicado");\n        ${e} entidad = ${e}Mapper.DesdeDto(dto);\n        _repo.Add(entidad);\n        return ${e}Mapper.DesdeEntidad(entidad);\n    }\n}`, [c('Contrato',`IAlta\\s*<\\s*${e}Dto\\s*>`),c('Inyección',`Alta${e}\\s*\\(\\s*IRepositorio${e}\\s+\\w+`),c('Asignar dependencia','_\\w+\\s*=\\s*\\w+\\s*;|this\\.\\w+\\s*=\\s*\\w+'),c('Validar DTO','==\\s*null|is\\s+null|ThrowIfNull'),c('Comprobar unicidad',`ExistePor${k}\\s*\\(|Any\\s*\\(`),c('Rechazar con excepción','\\bthrow\\b|ThrowIfNull'),c('Mapear a entidad',`\\b${e}Mapper\\.\\w+\\s*\\(`),c('Persistir vía repo','\\.Add\\s*\\('),c('Retornar DTO',`return\\s+${e}Mapper\\.\\w+\\s*\\(|return\\s+\\w+Dto\\s*;`)],4));
 add(code(base+'delete-api','api','DELETE '+e,`Escribí solo la acción DELETE /api/${p.toLowerCase()}/{id}. _baja.Ejecutar(id) lanza KeyNotFoundException si no existe. Retorná 204, 404 y 500 si ocurre error inesperado.`, `[HttpDelete("{id}")]\npublic IActionResult Delete(int id)\n{\n    try\n    {\n        _baja.Ejecutar(id);\n        return NoContent();\n    }\n    catch (KeyNotFoundException) { return NotFound(); }\n    catch (Exception) { return StatusCode(500); }\n}`, [c('Verbo y ruta','HttpDelete\\s*\\(\\s*"\\{id(?::int)?\\}"'),c('Parámetro ID','(?:IActionResult|ActionResult)\\s+\\w+\\s*\\(\\s*int\\s+\\w+'),c('Invocar caso de uso','\\.Ejecutar\\s*\\(\\s*\\w+'),c('204','NoContent\\s*\\(|StatusCode\\s*\\(\\s*204'),c('404','NotFound\\s*\\(|StatusCode\\s*\\(\\s*404'),c('500','StatusCode\\s*\\(\\s*500|Problem\\s*\\(')],4));
}
crud('Producto','Productos','Codigo');crud('Gerente','Gerentes','NumeroEmpleado');crud('Obrero','Obreros','NumeroEmpleado');crud('Libro','Libros','ISBN');
const gerencia='SuperChef S.A. fabrica electrodomésticos. Modelo: Id, Nombre, Codigo (5 letras + 5 números), Descripcion. Parte: Id, Nombre, PrecioUnitario. Cada modelo necesita partes con cantidad; una parte puede estar en varios modelos. OrdenFabricacion: Id, Fecha, ModeloId, Cantidad, GerenteId, FechaLimite, Cumplio (al finalizar). Gerente: Id, NumeroEmpleado, NombreCompleto. SQL Server local, instancia Ssrver1, BD SCSA, seguridad Windows. Todas las entidades tienen Id autonumérico.';
const trabajos='Una intendencia gestiona trabajos de reparación y mantenimiento de semáforos. Obrero: Id, NombreCompleto, NumeroEmpleado único, FechaIngreso. Cuadrilla: Id, Codigo único, Descripcion y obreros. Trabajo: Id, Fecha, Cuadrilla y herramientas. Mantenimiento agrega TiempoEstimado; Reparacion agrega CostoMaterialesEstimado. Herramienta: Id, Nombre, NumeroSerie único. SQL Server local sin instancia nombrada, BD BaseTrabajos, seguridad Windows.';
add(text('ex1-uml','uml','SuperChef: modelo conceptual', 'Escribí clases y relaciones con multiplicidad y navegabilidad. Podés expresarlas como texto UML. Incluí un Value Object para el código.', 'Modelo, Parte, CantidadParte, OrdenFabricacion, Gerente, VoCodigo.\nModelo 1 — 1..* CantidadParte; Parte 1 — 0..* CantidadParte.\nModelo 1 — 0..* OrdenFabricacion; Gerente 1 — 0..* OrdenFabricacion.\nOrdenFabricacion → Modelo y Gerente; Modelo → CantidadParte → Parte.\nModelo contiene VoCodigo. Navegaciones inversas según consultas/modelo elegido. Las cardinalidades de partes mínimas pueden variar según si se permiten borradores.',[c('Entidades centrales','(?=[\\s\\S]*Modelo)(?=[\\s\\S]*Parte)(?=[\\s\\S]*Gerente)(?=[\\s\\S]*Orden)'),c('Entidad de relación','CantidadParte|ModeloParte|DetalleModelo'),c('Value Object','VoCodigo|CodigoVO|Value Object|Objeto de valor'),c('Multiplicidad','0\\.\\.\\*|1\\.\\.\\*|1:N|1 a muchos'),c('Navegación','→|->|navega|navegabilidad')],{context:gerencia,manual:true}));
add(text('ex1-tables','ef','SuperChef: tablas','Escribí tablas con columnas, PK y FK. Considerá Id autonumérico para CantidadParte, como indica la letra para entidades; si elegís clave compuesta, justificá el mapeo.', 'Modelos(Id PK, Nombre, Codigo, Descripcion)\nPartes(Id PK, Nombre, PrecioUnitario)\nCantidadPartes(Id PK, ModeloId FK, ParteId FK, Cantidad) — unicidad ModeloId+ParteId\nOrdenes(Id PK, Fecha, ModeloId FK, Cantidad, GerenteId FK, FechaLimite, Cumplio nullable)\nGerentes(Id PK, NumeroEmpleado UNIQUE, NombreCompleto)\nCodigo puede mapearse en Modelos como valor owned/complejo configurado.',[c('Modelos y partes','(?=[\\s\\S]*Modelo)(?=[\\s\\S]*Parte)'),c('Intermedia con cantidad','(?=[\\s\\S]*Cantidad)(?=[\\s\\S]*ModeloId)(?=[\\s\\S]*ParteId)'),c('Orden con gerente','(?=[\\s\\S]*Orden)(?=[\\s\\S]*GerenteId)'),c('Fecha límite y cumplimiento','(?=[\\s\\S]*FechaL[ií]mite)(?=[\\s\\S]*Cumpli)'),c('PK y FK','(?=[\\s\\S]*PK)(?=[\\s\\S]*FK)')],{context:gerencia,manual:true}));
add(code('ex1-mvc','mvc','Alta de Gerente: MVC','Implementá GerenteController MVC con GET Create y POST Create. Inyectá IAlta<GerenteDto>, validá ModelState, usá el CU, redirigí y devolvé la vista con error de negocio.',`public class GerenteController : Controller
{
    private readonly IAlta<GerenteDto> _alta;
    public GerenteController(IAlta<GerenteDto> alta) { _alta = alta; }
    [HttpGet]
    public IActionResult Create() => View();
    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Create(GerenteDto dto)
    {
        if (!ModelState.IsValid) return View(dto);
        try
        {
            _alta.Ejecutar(dto);
            return RedirectToAction(nameof(Index));
        }
        catch (LogicaNegocioException e)
        {
            ModelState.AddModelError("", e.Message);
            return View(dto);
        }
    }
}`, [c('Controller MVC',':\\s*Controller\\b'),c('Inyección','GerenteController\\s*\\(\\s*IAlta\\s*<\\s*GerenteDto'),c('GET vista','HttpGet[\\s\\S]*View\\s*\\('),c('POST','HttpPost'),c('ModelState','ModelState\\.IsValid'),c('Ejecutar','\\.Ejecutar\\s*\\('),c('Redirección','RedirectToAction\\s*\\('),c('Errores','catch[\\s\\S]*(?:AddModelError|ViewBag)[\\s\\S]*View\\s*\\(')],4,{context:gerencia}));
function altaReal(e,p,ctx,id){const v=e.toLowerCase();return [code(id+'-cu','cu','Alta de '+e+': aplicación',`Implementá la interfaz IAlta<T> y Alta${e}, con IRepositorio${e}. NumeroEmpleado es int y único. El contrato retorna DTO. Asumí DTO y Mapper dados.`, `public interface IAlta<T> { T Ejecutar(T dto); }
public class Alta${e} : IAlta<${e}Dto>
{
    private readonly IRepositorio${e} _repo;
    public Alta${e}(IRepositorio${e} repo) { _repo = repo; }
    public ${e}Dto Ejecutar(${e}Dto dto)
    {
        if (dto == null) throw new LogicaNegocioException("Datos inválidos");
        if (_repo.ExisteNumero(dto.NumeroEmpleado))
            throw new LogicaNegocioException("Número repetido");
        ${e} entidad = ${e}Mapper.DesdeDto(dto);
        _repo.Add(entidad);
        return ${e}Mapper.DesdeEntidad(entidad);
    }
}`, [c('Interfaz y contrato','interface\\s+IAlta|IAlta\\s*<'),c('Constructor inyectado',`Alta${e}\\s*\\(\\s*IRepositorio${e}`),c('Asignación','_\\w+\\s*=\\s*\\w+\\s*;'),c('Nulo','==\\s*null|is\\s+null|ThrowIfNull'),c('Unicidad','Existe\\w*\\s*\\(|BuscarPorNumero\\s*\\('),c('Excepción','throw\\s+new'),c('Mapper',`${e}Mapper\\.\\w+`),c('Alta repo','\\.Add\\s*\\('),c('Retorno DTO',`return\\s+${e}Mapper\\.\\w+|return\\s+\\w+Dto`)],4,{context:ctx}),code(id+'-repo','repo','Alta de '+e+': acceso a datos',`Implementá Repositorio${e} : IRepositorio${e}, inyectando AppDbContext. Escribí Add y bool ExisteNumero(int numero).`, `public class Repositorio${e} : IRepositorio${e}
{
    private readonly AppDbContext _context;
    public Repositorio${e}(AppDbContext context) { _context = context; }
    public bool ExisteNumero(int numero)
    {
        return _context.${p}.Any(x => x.NumeroEmpleado == numero);
    }
    public void Add(${e} ${v})
    {
        ArgumentNullException.ThrowIfNull(${v});
        _context.${p}.Add(${v});
        _context.SaveChanges();
    }
}`, [c('Implementa interfaz',`:\\s*IRepositorio${e}`),c('Constructor',`Repositorio${e}\\s*\\(\\s*\\w+Context`),c('Asignación','_\\w+\\s*=\\s*\\w+\\s*;'),c('Unicidad','Any\\s*\\([\\s\\S]*NumeroEmpleado|FirstOrDefault\\s*\\([\\s\\S]*NumeroEmpleado'),c('Firma alta',`void\\s+Add\\s*\\(\\s*${e}\\s+\\w+`),c('Agregar',`\\.${p}\\.Add\\s*\\(`),c('Persistencia','SaveChanges\\s*\\(')],4,{context:ctx}),code(id+'-di','di','Registrar alta de '+e,'Registrá repositorio y caso de uso en Program.cs con AddScoped. No hace falta AddDbContext.',`builder.Services.AddScoped<IRepositorio${e}, Repositorio${e}>();
builder.Services.AddScoped<IAlta<${e}Dto>, Alta${e}>();`,[c('Repositorio',`AddScoped\\s*<\\s*IRepositorio${e}\\s*,\\s*Repositorio${e}\\s*>`),c('Caso de uso',`AddScoped\\s*<\\s*IAlta\\s*<\\s*${e}Dto\\s*>\\s*,\\s*Alta${e}\\s*>`)],2,{context:ctx})]}
add(...altaReal('Gerente','Gerentes',gerencia,'ex1'),...altaReal('Obrero','Obreros',trabajos,'ex2'));
function conn(id,db,server,context){return code(id,'di','Cadena de conexión: '+db,'Escribí el fragmento JSON de appsettings.json. SQL Server '+(server.includes('Ssrver1')?'local con instancia Ssrver1':'local sin nombre de instancia')+', BD '+db+', seguridad integrada de Windows. Usá la clave ExamenDB.',`{\n  "ConnectionStrings": {\n    "ExamenDB": "Server=${server};Database=${db};Integrated Security=True;TrustServerCertificate=True;"\n  }\n}`, [c('Sección ConnectionStrings','"ConnectionStrings"\\s*:'),c('Clave ExamenDB','"ExamenDB"\\s*:'),c('Servidor',server.includes('Ssrver1')?'(?:Server|Data Source)\\s*=\\s*(?:\\(local\\)|\\.|localhost)\\\\\\\\Ssrver1':'(?:Server|Data Source)\\s*=\\s*(?:\\.|\\(local\\)|localhost)\\s*;'),c('Base de datos',`(?:Database|Initial Catalog)\\s*=\\s*${db}`),c('Seguridad Windows','Integrated Security\\s*=\\s*(?:True|SSPI)|Trusted_Connection\\s*=\\s*(?:True|Yes)')],2,{context,json:true})}
add(conn('ex1-conn','SCSA','(local)\\\\Ssrver1',gerencia),conn('ex2-conn','BaseTrabajos','.',trabajos));
add(code('ex1-linq-a','linq','Modelos por parte','Dado parteId, obtener los modelos que contienen esa parte, ordenados por nombre ascendente y luego código descendente. Usá Modelo.CantidadPartes y CantidadParte.ParteId. Supongamos Codigo mapeado como string consultable (si es VO, usá su propiedad Valor).',`public IEnumerable<Modelo> ObtenerPorParte(int parteId)
{
    return _context.Modelos
        .Where(m => m.CantidadPartes.Any(c => c.ParteId == parteId))
        .OrderBy(m => m.Nombre)
        .ThenByDescending(m => m.Codigo)
        .ToList();
}`, [c('Colección de Modelo','(?:IEnumerable|List|IList)<\\s*Modelo\\s*>'),c('Parámetro entero','\\(\\s*int\\s+\\w+'),c('Filtro de relación','Where\\s*\\([\\s\\S]*ParteId|Where\\s*\\([\\s\\S]*Parte\\.Id'),c('Obtener Modelo','_context\\.Modelos|Select\\s*\\([^)]*\\.Modelo'),c('Orden ascendente','OrderBy\\s*\\([^)]*\\.Nombre'),c('Segundo descendente','ThenByDescending\\s*\\([^)]*\\.Codigo'),c('Retorno','return|=>')],4,{context:gerencia}));
add(code('ex1-linq-b','linq','Modelos por gerente y fechas','Dadas desde, hasta y gerenteId, obtener los modelos cuya orden se emitió en ese intervalo inclusive y por ese gerente, sin repetir. La letra no registra fecha real de finalización; asumí Fecha de orden como criterio. Usá OrdenFabricacion.Modelo.',`public IEnumerable<Modelo> ObtenerModelos(DateTime desde, DateTime hasta, int gerenteId)
{
    return _context.Ordenes
        .Where(o => o.GerenteId == gerenteId && o.Fecha >= desde && o.Fecha <= hasta)
        .Select(o => o.Modelo)
        .Distinct()
        .ToList();
}`, [c('Colección Modelo','(?:IEnumerable|List|IList)<\\s*Modelo\\s*>'),c('Fechas y gerente','DateTime[\\s\\S]*DateTime[\\s\\S]*int|int[\\s\\S]*DateTime[\\s\\S]*DateTime'),c('Gerente','GerenteId\\s*==|Gerente\\.Id\\s*=='),c('Inicio inclusivo','Fecha\\s*>=|<=\\s*\\w+\\.Fecha'),c('Fin inclusivo','Fecha\\s*<=|>=\\s*\\w+\\.Fecha'),c('Modelos sin repetir','Select\\s*\\([^)]*\\.Modelo[\\s\\S]*Distinct|_context\\.Modelos[\\s\\S]*Any')],4,{context:gerencia}));
add({...exercises.find(e=>e.id==='crud-gerente-delete-api'),id:'ex1-delete',title:'Baja de Modelo: Web API',prompt:'Escribí solo la acción DELETE de ModelosController. La baja por id ya existe en _baja; lanza KeyNotFoundException si no existe. Retorná 204, 404 y 500.',context:gerencia});
add(text('ex1-request','api','Solicitud de baja','Indicá URL relativa para eliminar Modelo 5, verbo, parámetro y si hay body. Supongamos [Route("api/[controller]")] en ModelosController.','DELETE /api/modelos/5\nParámetro id = 5 en la ruta. Sin body.',[c('Verbo DELETE','\\bDELETE\\b'),c('Ruta','/api/modelos/5'),c('Identificador','id\\s*=\\s*5|id.+ruta'),c('Sin body','sin (?:body|cuerpo)|no (?:lleva|tiene) (?:body|cuerpo)')],{context:gerencia}));
add(text('ex2-uml','uml','Semáforos: modelo conceptual','Escribí clases, relaciones, cardinalidades y navegabilidad. Indicá herencia y justificá si hay composición.','Trabajo abstracto (opcional), Mantenimiento y Reparacion heredan Trabajo. Cuadrilla 1 — 0..* Trabajo; Trabajo → Cuadrilla. Cuadrilla → Obrero: 1..* obreros por cuadrilla; el otro extremo depende de si se comparte o asigna exclusivamente (no especificado). Trabajo → Herramienta: 1..* herramientas por trabajo, 0..* trabajos por herramienta. No se exige composición: obreros y herramientas pueden existir independientemente.',[c('Clases','(?=[\\s\\S]*Obrero)(?=[\\s\\S]*Cuadrilla)(?=[\\s\\S]*Trabajo)(?=[\\s\\S]*Herramienta)'),c('Subtipos','(?=[\\s\\S]*Mantenimiento)(?=[\\s\\S]*Reparaci[oó]n)'),c('Herencia','heren|generaliz|hereda|<\\|--'),c('Cardinalidades','0\\.\\.\\*|1\\.\\.\\*'),c('Navegación','→|->|navega'),c('Composición justificada','composici[oó]n')],{context:trabajos,manual:true}));
add(text('ex2-tables','ef','Semáforos: tablas','Proponé tablas EF Core por defecto (TPH). Elegí y explicá si Obrero pertenece a una única cuadrilla o si puede compartir varias.','Obreros(Id PK, NombreCompleto, NumeroEmpleado UNIQUE, FechaIngreso, CuadrillaId FK si asignación única)\nCuadrillas(Id PK, Codigo UNIQUE, Descripcion)\nTrabajos(Id PK, Fecha, CuadrillaId FK, Discriminator, TiempoEstimado nullable, CostoMaterialesEstimado nullable)\nHerramientas(Id PK, Nombre, NumeroSerie UNIQUE)\nTrabajoHerramienta(TrabajoId PK/FK, HerramientaId PK/FK)\nSi hay múltiples cuadrillas por obrero: ObreroCuadrilla(ObreroId PK/FK, CuadrillaId PK/FK), sin CuadrillaId en Obrero.',[c('Entidades','(?=[\\s\\S]*Obrero)(?=[\\s\\S]*Cuadrilla)(?=[\\s\\S]*Trabajo)(?=[\\s\\S]*Herramienta)'),c('TPH discriminador','Discriminator|Discriminador'),c('Campos de subtipos','(?=[\\s\\S]*Tiempo)(?=[\\s\\S]*Costo)'),c('Tabla puente','TrabajoHerramienta|HerramientaTrabajo|TrabajosHerramientas'),c('Claves','(?=[\\s\\S]*PK)(?=[\\s\\S]*FK)')],{context:trabajos,manual:true}));
add(code('ex2-context','ef','DbContext completo','Escribí AppDbContext con DbContextOptions<AppDbContext> y DbSet de Obrero, Cuadrilla, Trabajo, Mantenimiento, Reparacion y Herramienta. Configuración por inyección; alternativas explícitas con modelBuilder son válidas si registran tipos.',`public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Obrero> Obreros { get; set; }
    public DbSet<Cuadrilla> Cuadrillas { get; set; }
    public DbSet<Trabajo> Trabajos { get; set; }
    public DbSet<Mantenimiento> Mantenimientos { get; set; }
    public DbSet<Reparacion> Reparaciones { get; set; }
    public DbSet<Herramienta> Herramientas { get; set; }
}`, [c('Herencia DbContext',':\\s*DbContext\\b'),c('Options y base','DbContextOptions\\s*<\\s*AppDbContext\\s*>[\\s\\S]*base\\s*\\('),...['Obrero','Cuadrilla','Trabajo','Mantenimiento','Reparacion','Herramienta'].map(e=>c('Registrar '+e,`(?:DbSet|Entity)\\s*<\\s*${e}\\s*>`))],3,{context:trabajos}));
add(code('ex2-program','di','Configurar contexto en Program.cs','Registrá AppDbContext con SQL Server, levantando ExamenDB desde appsettings.json.',`builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("ExamenDB")));`,[c('AddDbContext','AddDbContext\\s*<\\s*AppDbContext\\s*>'),c('UseSqlServer','UseSqlServer\\s*\\('),c('GetConnectionString','GetConnectionString\\s*\\(\\s*"ExamenDB"')],2,{context:trabajos}));
add(code('ex2-linq-a','linq','Mantenimientos de cuadrilla por año','Dado anio y cuadrillaId, obtener Mantenimiento de esa cuadrilla en ese año, ordenar fecha ascendente e incluir Herramientas. Usá _context.Trabajos.',`public IEnumerable<Mantenimiento> ObtenerMantenimientos(int anio, int cuadrillaId)
{
    return _context.Trabajos.OfType<Mantenimiento>()
        .Where(t => t.Fecha.Year == anio && t.CuadrillaId == cuadrillaId)
        .Include(t => t.Herramientas)
        .OrderBy(t => t.Fecha)
        .ToList();
}`, [c('Retorno colección','(?:IEnumerable|List|IList)<\\s*Mantenimiento\\s*>'),c('Tipo derivado','OfType\\s*<\\s*Mantenimiento\\s*>|_context\\.Mantenimientos'),c('Año','Fecha\\.Year\\s*==|Fecha\\s*>=([\\s\\S]*?)Fecha\\s*<'),c('Cuadrilla','CuadrillaId\\s*==|Cuadrilla\\.Id\\s*=='),c('Herramientas incluidas','Include\\s*\\([^)]*Herramientas'),c('Orden','OrderBy\\s*\\([^)]*Fecha')],4,{context:trabajos}));
add(code('ex2-linq-b','linq','Herramientas usadas en una fecha','Dada fecha, obtener las herramientas utilizadas ese día en los trabajos, sin repetir. Fecha incluye hora, así que compará el día calendario.',`public IEnumerable<Herramienta> ObtenerHerramientas(DateTime fecha)
{
    return _context.Trabajos
        .Where(t => t.Fecha.Date == fecha.Date)
        .SelectMany(t => t.Herramientas)
        .Distinct()
        .ToList();
}`, [c('Colección Herramienta','(?:IEnumerable|List|IList)<\\s*Herramienta\\s*>'),c('Fecha','DateTime\\s+\\w+'),c('Filtrar día','Fecha\\.Date\\s*==|Fecha\\s*>=([\\s\\S]*?)Fecha\\s*<'),c('Aplanar herramientas','SelectMany\\s*\\([^)]*Herramientas|_context\\.Herramientas[\\s\\S]*Any'),c('Sin repetición','Distinct\\s*\\(|_context\\.Herramientas[\\s\\S]*Any')],4,{context:trabajos}));
add(code('ex2-api','api','Alta de Obrero: Web API','Escribí ObrerosController con inyección de IAlta<ObreroDto>. POST recibe JSON, llama caso de uso y retorna 201 (con ubicación si existe GetById), 400 para error de negocio y 500 inesperado. Asumí GetById(int id) existe.',`[ApiController]
[Route("api/[controller]")]
public class ObrerosController : ControllerBase
{
    private readonly IAlta<ObreroDto> _alta;
    public ObrerosController(IAlta<ObreroDto> alta) { _alta = alta; }
    [HttpPost]
    public IActionResult Create([FromBody] ObreroDto dto)
    {
        try
        {
            ObreroDto nuevo = _alta.Ejecutar(dto);
            return CreatedAtAction(nameof(GetById), new { id = nuevo.Id }, nuevo);
        }
        catch (LogicaNegocioException e) { return BadRequest(e.Message); }
        catch (Exception) { return StatusCode(500); }
    }
}`, [c('API Controller','ApiController[\\s\\S]*ControllerBase'),c('Ruta','Route\\s*\\('),c('Inyectar alta','ObrerosController\\s*\\(\\s*IAlta\\s*<\\s*ObreroDto'),c('POST','HttpPost'),c('DTO','ObreroDto\\s+\\w+'),c('Ejecutar','\\.Ejecutar\\s*\\('),c('201','CreatedAtAction\\s*\\(|Created\\s*\\(|StatusCode\\s*\\(\\s*201'),c('400 o conflicto','BadRequest\\s*\\(|StatusCode\\s*\\(\\s*400|Conflict\\s*\\('),c('500','StatusCode\\s*\\(\\s*500|Problem\\s*\\(')],4,{context:trabajos}));
add(code('ex2-jwt','jwt','Autenticar HttpClient','Escribí la línea que configura httpClient para autenticarse mediante JWT almacenado en token.',`httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);`,[c('Header Authorization','DefaultRequestHeaders\\.Authorization\\s*='),c('Bearer y token','AuthenticationHeaderValue\\s*\\(\\s*"Bearer"\\s*,\\s*token\\s*\\)')],2,{context:trabajos}));
add(code('linq-category','linq','Productos por categoría','Implementá ObtenerPorCategoria(int categoriaId) en RepositorioProducto. Devuelve todos los productos de la categoría.',`public IEnumerable<Producto> ObtenerPorCategoria(int categoriaId)
{
    return _context.Productos.Where(p => p.CategoriaId == categoriaId).ToList();
}`, [c('Colección','(?:IEnumerable|List|IList)<\\s*Producto\\s*>'),c('Parámetro','\\(\\s*int\\s+\\w+'),c('DbSet','_context\\.Productos'),c('Filtro','Where\\s*\\([^)]*(?:CategoriaId|Categoria\\.Id)\\s*=='),c('Retorno','return|=>')],3));
add(code('linq-price','linq','Precio y orden','Obtener productos con Precio mayor a minimo, ordenados de mayor a menor precio.',`public IEnumerable<Producto> ObtenerCaros(decimal minimo)
{
    return _context.Productos.Where(p => p.Precio > minimo).OrderByDescending(p => p.Precio).ToList();
}`, [c('Colección','(?:IEnumerable|List)<\\s*Producto\\s*>'),c('Filtro','Where\\s*\\([^)]*Precio\\s*>'),c('Orden descendente','OrderByDescending\\s*\\([^)]*Precio')],2));
add(code('api-get','api','GET por ID','Escribí GET /api/productos/{id}. _buscar.Ejecutar(id) retorna ProductoDto? (null si no existe). Devolvé 200 o 404.',`[HttpGet("{id}")]
public IActionResult GetById(int id)
{
    ProductoDto? dto = _buscar.Ejecutar(id);
    if (dto == null) return NotFound();
    return Ok(dto);
}`, [c('GET con ruta','HttpGet\\s*\\(\\s*"\\{id(?::int)?\\}"'),c('Ejecutar','\\.Ejecutar\\s*\\('),c('404','NotFound\\s*\\('),c('200','Ok\\s*\\(')],3));
add(code('api-put','api','PUT de Producto','Escribí PUT /api/productos/{id}, recibe ProductoDto. _modificar.Ejecutar(id,dto) lanza KeyNotFoundException o ArgumentException. Retorná 204, 404, 400.',`[HttpPut("{id}")]
public IActionResult Update(int id, [FromBody] ProductoDto dto)
{
    try { _modificar.Ejecutar(id, dto); return NoContent(); }
    catch (KeyNotFoundException) { return NotFound(); }
    catch (ArgumentException e) { return BadRequest(e.Message); }
}`, [c('PUT','HttpPut\\s*\\(\\s*"\\{id(?::int)?\\}"'),c('ID y DTO','int\\s+\\w+[\\s\\S]*ProductoDto\\s+\\w+'),c('Ejecutar','Ejecutar\\s*\\([^,]+,[^)]+\\)'),c('204','NoContent\\s*\\('),c('404','NotFound\\s*\\('),c('400','BadRequest\\s*\\(')],3));
add(code('cu-delete','cu','Caso de uso de baja','Implementá BajaProducto : IBaja. Recibe id, inyectá IRepositorioProducto. El repo Remove(int id) ya valida inexistencia.',`public class BajaProducto : IBaja
{
    private readonly IRepositorioProducto _repo;
    public BajaProducto(IRepositorioProducto repo) { _repo = repo; }
    public void Ejecutar(int id) { _repo.Remove(id); }
}`, [c('Interfaz',':\\s*IBaja'),c('Constructor','BajaProducto\\s*\\(\\s*IRepositorioProducto'),c('Asignación','_\\w+\\s*=\\s*\\w+'),c('Método','void\\s+Ejecutar\\s*\\(\\s*int'),c('Llamar repo','\\.Remove\\s*\\(')],3));
add(code('cu-update','cu','Caso de uso de modificación','Implementá ModificarProducto con constructor IRepositorioProducto y void Ejecutar(int id, ProductoDto dto). Buscar, validar inexistencia, cambiar Nombre y Precio y llamar Update.',`public class ModificarProducto
{
    private readonly IRepositorioProducto _repo;
    public ModificarProducto(IRepositorioProducto repo) { _repo = repo; }
    public void Ejecutar(int id, ProductoDto dto)
    {
        Producto? producto = _repo.FindById(id);
        if (producto == null) throw new KeyNotFoundException();
        producto.Nombre = dto.Nombre;
        producto.Precio = dto.Precio;
        _repo.Update(producto);
    }
}`, [c('Constructor','ModificarProducto\\s*\\(\\s*IRepositorioProducto'),c('Buscar','FindById\\s*\\('),c('Validar','(?:==\\s*null|is\\s+null|\\?\\?\\s*throw)[\\s\\S]*throw|\\?\\?\\s*throw'),c('Nombre','\\.Nombre\\s*=\\s*\\w+\\.Nombre'),c('Precio','\\.Precio\\s*=\\s*\\w+\\.Precio'),c('Persistencia','\\.Update\\s*\\(')],3));
const exams=[{id:'2025',title:'SuperChef S.A.',date:'30/05/2025',context:gerencia,source:'material/examen 1.pdf',duration:180,items:[['ex1-uml',5],['ex1-tables',5],['ex1-mvc',12],['ex1-cu',10],['ex1-repo',10],['ex1-di',4],['ex1-conn',5],['ex1-linq-a',15],['ex1-linq-b',15],['ex1-delete',10],['ex1-request',5],['q-404',2],['q-400',2]]},{id:'2026',title:'Intendencia',date:'29/05/2026',context:trabajos,source:'material/examen 2.pdf',duration:180,items:[['ex2-uml',5],['ex2-tables',5],['ex2-context',5],['ex2-conn',2],['ex2-program',3],['ex2-cu',15],['ex2-repo',15],['ex2-di',6],['ex2-linq-a',15],['ex2-linq-b',15],['ex2-api',12],['ex2-jwt',2]]},{id:'entrenamiento',title:'Comercio de productos',date:'Simulacro nuevo',context:'Un comercio gestiona productos (Id, Nombre, Codigo único, Precio, CategoriaId) y categorías. Cada producto pertenece a una categoría. Practicá los contratos indicados en cada consigna.',duration:90,items:[['uml-cat',5],['q-fk',5],['crud-producto-interface',8],['crud-producto-add',8],['crud-producto-remove',8],['crud-producto-cu',12],['cu-update',10],['linq-category',10],['linq-price',10],['api-get',8],['api-put',8],['crud-producto-delete-api',8]]}];
// Microprácticas para empezar por una sola instrucción antes de resolver una clase.
add(code('guided-save','repo','Completar: guardar cambios','Completá solamente la línea que falta.\npublic void Add(Producto p)\n{\n    _context.Productos.Add(p);\n    // TU LÍNEA\n}', '_context.SaveChanges();',[c('Guardar cambios','_context\\.SaveChanges\\s*\\(\\s*\\)\\s*;')],1));
add(code('guided-ctor','di','Completar: constructor','Completá solamente el cuerpo del constructor.\nprivate readonly IRepositorioProducto _repo;\npublic AltaProducto(IRepositorioProducto repo) { /* TU LÍNEA */ }','_repo = repo;',[c('Asignar dependencia','(?:this\\.)?_repo\\s*=\\s*repo\\s*;')],1));
add(code('guided-linq','linq','Completar: filtro de categoría','Escribí la expresión que reemplaza los puntos suspensivos.\nreturn _context.Productos.Where( ... ).ToList();\nRecibís int categoriaId.','p => p.CategoriaId == categoriaId',[c('Lambda','\\w+\\s*=>'),c('Comparación','\\.CategoriaId\\s*==\\s*categoriaId|categoriaId\\s*==\\s*\\w+\\.CategoriaId')],1));
add(code('guided-api','api','Completar: respuesta 404','Completá solamente la instrucción que falta.\nif (producto == null) { /* TU LÍNEA */ }','return NotFound();',[c('Retorno 404','return\\s+(?:NotFound\\s*\\(\\s*\\)|StatusCode\\s*\\(\\s*404\\s*\\))\\s*;')],1));
add(code('guided-map','cu','Completar: mapear DTO','Completá la línea que convierte ProductoDto dto en entidad Producto. Asumí ProductoMapper.DesdeDto.','Producto producto = ProductoMapper.DesdeDto(dto);',[c('Entidad destino','(?:Producto|var)\\s+\\w+\\s*='),c('Mapper','ProductoMapper\\.DesdeDto\\s*\\(\\s*dto\\s*\\)')],1));
q('guided-order','cu','Ordenar: alta en capas','Elegí el orden correcto de pasos de un alta con validación de duplicados.',['Repo.Add → DTO → Mapper → validar','Recibir DTO → validar duplicado → mapear a entidad → Repo.Add → mapear retorno','Mapper → Controller → SaveChanges en caso de uso','Guardar → comprobar duplicado → mapear'],1,'Primero validamos, luego persistimos; el retorno puede mapearse después de guardar para tener el Id.');
q('guided-debug','repo','Detective: error en el método','public void Add(Producto p) { _context.Productos.Add(p); _context.SaveChange(); } ¿Cuál es el error principal de EF?',['Add recibe un int','SaveChange no existe; es SaveChanges()','Debe devolver siempre IEnumerable','Add debería estar en el controller'],1,'SaveChanges() tiene s final. La compilación detectaría el nombre incorrecto.');
q('guided-debug-linq','linq','Detective: ordenamiento','¿Qué problema tiene .OrderBy(p => p.Nombre).OrderByDescending(p => p.Codigo)?',['No se puede ordenar por string','El segundo OrderBy reemplaza el orden principal; usar ThenByDescending','Falta Add','No hay problema'],1,'ThenByDescending añade un criterio sin sustituir el primero.');
q('guided-debug-mvc','mvc','Detective: capa equivocada','La letra pide Controller MVC para alta desde formulario. Se escribió return CreatedAtAction(...). ¿Qué harías?',['Mantenerlo: MVC exige 201','Retornar View en errores y RedirectToAction al completar','Mover la vista al repo','Usar _context directo en Controller'],1,'CreatedAtAction es típico de Web API. El formulario MVC tiene un flujo distinto.');
