function Form(){
        // Funció per validar la data de naixement (major d'edat)
        function validarDataNaixement() {
            const dataNaixement = document.getElementById('data_naixement').value;
            const dataNaixementDate = new Date(dataNaixement);
            const avui = new Date();
            const majorDedad = new Date(avui.setFullYear(avui.getFullYear() - 18));

            if (dataNaixementDate > majorDedad) {
                document.getElementById('data_error').classList.remove('hidden');
                return false;
            } else {
                document.getElementById('data_error').classList.add('hidden');
                return true;
            }
        }

        // Funció per validar el correu electrònic
        function validarCorreu() {
            const correu = document.getElementById('correu').value;
            const correuRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
            if (!correuRegex.test(correu)) {
                document.getElementById('correu_error').classList.remove('hidden');
                return false;
            } else {
                document.getElementById('correu_error').classList.add('hidden');
                return true;
            }
        }

        // Funció per validar el telèfon
        function validarTelefon() {
            const telefon = document.getElementById('telefon').value;
            const telefonRegex = /^\d{9}$/;
            if (!telefonRegex.test(telefon)) {
                document.getElementById('telefon_error').classList.remove('hidden');
                return false;
            } else {
                document.getElementById('telefon_error').classList.add('hidden');
                return true;
            }
        }

        // Event per validar tot el formulari
        document.getElementById('form').addEventListener('submit', function(event) {
            let valid = true;

            // Validacions
            if (!validarDataNaixement()) valid = false;
            if (!validarCorreu()) valid = false;
            if (!validarTelefon()) valid = false;

            // Si alguna validació falla, evitem que es submès el formulari
            if (!valid) {
                event.preventDefault();
            }
        });
    return(

            <div >
        <h2>Formulari de Registre</h2>
        <form action="" method="POST" id="form" novalidate>

            
            <div>
                <label for="nom">Nom</label>
                <input type="text" id="nom" name="nom" required/>
            </div>

            
            <div>
                <label for="cognom" class="block text-sm font-medium text-gray-700">Cognom</label>
                <input type="text" id="cognom" name="cognom" required />
            </div>

           
            <div>
                <label for="data_naixement">Data de Naixement</label>
                <input type="date" id="data_naixement" name="data_naixement" required />
                <span id="data_error" class="hidden">Has de ser major d'edat (18 anys mínim).</span>
            </div>

            
            <div>
                <label for="correu">Correu Electrònic</label>
                <input type="email" id="correu" name="correu" required />
                <span id="correu_error" class="hidden">El correu electrònic no és vàlid.</span>
            </div>

            
            <div>
                <label for="telefon">Telèfon</label>
                <input type="tel" id="telefon" name="telefon" pattern="^\d{9}$" required />
                <span id="telefon_error" class="hidden">El número de telèfon no és vàlid (9 dígits).</span>
            </div>

            
            <div class="mb-4">
                <label for="adreca">Adreça</label>
                <input type="text" id="adreca" name="adreca" required />
            </div>

            
            <div>
                <button type="submit">Enviar</button>
            </div>
        </form>
    </div>     
    )
    
}

export default Form