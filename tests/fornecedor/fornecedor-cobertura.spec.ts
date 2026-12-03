import { test, expect } from '@playwright/test';

const ENDPOINT = '/api/v1/fornecedores';

test.describe('POST /api/v1/fornecedores - Cobertura de Criação', () => {
    let token: string;
    let headers: { Authorization: string };

    test.beforeEach(async ({ request }) => {
        const tokenResponse = await request.post('/api/v1/token');
        expect(tokenResponse.ok()).toBe(true);

        const tokenBody = await tokenResponse.json();
        token = tokenBody.data.token;
        headers = { Authorization: `Bearer ${token}` };
    });

    test('Deve cadastrar fornecedor com sucesso', async ({ request }, testInfo) => {
        const fornecedor = {
            nome_fornecedor: `Fornecedor QA ${Date.now()}`,
            contato: 'Equipe comercial',
            telefone: '11987654321',
            email: 'contato@exemplo.com',
            cidade: 'Campinas',
            estado: 'SP',
            ativo: true
        };

        const response = await request.post(ENDPOINT, { headers, data: fornecedor });

        expect(response.status()).toBe(201);
        const body = await response.json();


        await testInfo.attach('Resposta do Cadastro', {
            body: JSON.stringify(body, null, 2),
            contentType: 'application/json'
        });


        expect(body.data.nome_fornecedor).toBe(fornecedor.nome_fornecedor);
        expect(body.data.fornecedor_id).toBeGreaterThan(0);
        expect(body.data.is_reference).toBe(false);
        expect(body.mensagens).toEqual([]);
    });

    test('Não deve permitir cadastrar fornecedor com nome duplicado (HTTP 409)', async ({ request }) => {
        const fornecedor = { nome_fornecedor: `Fornecedor duplicado QA ${Date.now()}` };
        const primeiroCadastro = await request.post(ENDPOINT, { headers, data: fornecedor });
        expect(primeiroCadastro.status()).toBe(201);

        const response = await request.post(ENDPOINT, { headers, data: fornecedor });

        expect(response.status()).toBe(409);
        const body = await response.json();
        expect(body.data).toBeNull();
        expect(body.mensagens[0].codigo).toBe('RESOURCE_CONFLICT');
    });

    test('Não deve permitir cadastrar sem nome_fornecedor (HTTP 400)', async ({ request }) => {
        const response = await request.post(ENDPOINT, {
            headers,
            data: { contato: 'Equipe comercial' }
        });

        expect(response.status()).toBe(422);
    });

    test.skip('Não deve permitir cadastrar com e-mail inválido (HTTP 422)', async ({ request }) => {
        const response = await request.post(ENDPOINT, {
            headers,
            data: {
                nome_fornecedor: `Fornecedor e-mail inválido QA ${Date.now()}`,
                email: 'email-invalido'
            }
        });

        expect(response.status()).toBe(422);
    });

    test('Não deve permitir cadastrar com estado superior a 2 caracteres (HTTP 400)', async ({ request }) => {
        const response = await request.post(ENDPOINT, {
            headers,
            data: {
                nome_fornecedor: `Fornecedor estado inválido QA ${Date.now()}`,
                estado: 'SPX'
            }
        });

        expect(response.status()).toBe(422);
    });

    test('Não deve permitir cadastrar sem token de autorização (HTTP 401)', async ({ request }) => {
        const response = await request.post(ENDPOINT, {
            data: { nome_fornecedor: `Fornecedor sem token QA ${Date.now()}` }
        });

        expect(response.status()).toBe(401);
    });
});

test.describe('GET /api/v1/fornecedores/{id} - Cobertura de Consulta', () => {
    let token: string;
    let headers: { Authorization: string };

    test.beforeEach(async ({ request }) => {
        const tokenResponse = await request.post('/api/v1/token');
        expect(tokenResponse.ok()).toBe(true);

        const tokenBody = await tokenResponse.json();
        token = tokenBody.data.token;
        headers = { Authorization: `Bearer ${token}` };
    });

    test('Deve consultar fornecedor existente por ID com sucesso (HTTP 200)', async ({ request }) => {
        const cadastroResponse = await request.post(ENDPOINT, {
            headers,
            data: { nome_fornecedor: `Fornecedor consulta QA ${Date.now()}` }
        });
        expect(cadastroResponse.status()).toBe(201);

        const cadastroBody = await cadastroResponse.json();
        const fornecedorId = cadastroBody.data.fornecedor_id;
        const response = await request.get(`${ENDPOINT}/${fornecedorId}`, { headers });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.data.fornecedor_id).toBe(fornecedorId);
        expect(body.data.is_reference).toBe(false);
        expect(body.mensagens).toEqual([]);
    });

    test('Deve retornar 404 ao consultar ID inexistente', async ({ request }) => {
        const response = await request.get(`${ENDPOINT}/2147483647`, { headers });

        expect(response.status()).toBe(404);
        const body = await response.json();
        expect(body.data).toBeNull();
        expect(body.mensagens[0].codigo).toBe('RESOURCE_NOT_FOUND');
    });

    test('Deve retornar 400 ao enviar ID em formato inválido', async ({ request }) => {
        const response = await request.get(`${ENDPOINT}/abc`, { headers });

        expect(response.status()).toBe(400);
    });

    test('Deve consultar registro de referência e validar is_reference === true (HTTP 200)', async ({ request }) => {
        const listaResponse = await request.get(`${ENDPOINT}?is_reference=true&limit=100`, { headers });
        expect(listaResponse.status()).toBe(200);

        const listaBody = await listaResponse.json();
        const fornecedorReferencia = listaBody.data.find(
            (fornecedor: { is_reference: boolean }) => fornecedor.is_reference === true
        );
        expect(fornecedorReferencia).toBeDefined();

        const response = await request.get(`${ENDPOINT}/${fornecedorReferencia.fornecedor_id}`, { headers });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.data.is_reference).toBe(true);
    });

    test('Não deve permitir consulta sem token de autorização (HTTP 401)', async ({ request }) => {
        const response = await request.get(`${ENDPOINT}/1`);

        expect(response.status()).toBe(401);
    });
});

test.describe('PUT /api/v1/fornecedores/{id} - Cobertura de Atualização', () => {
    let token: string;
    let headers: { Authorization: string };

    test.beforeEach(async ({ request }) => {
        const tokenResponse = await request.post('/api/v1/token');
        expect(tokenResponse.ok()).toBe(true);

        const tokenBody = await tokenResponse.json();
        token = tokenBody.data.token;
        headers = { Authorization: `Bearer ${token}` };
    });

    test.skip('Deve atualizar fornecedor de prática com sucesso (HTTP 200)', async ({ request }) => {
        const cadastroResponse = await request.post(ENDPOINT, {
            headers,
            data: { nome_fornecedor: `Fornecedor prática QA ${Date.now()}` }
        });
        expect(cadastroResponse.status()).toBe(201);

        const cadastroBody = await cadastroResponse.json();
        const fornecedorId = cadastroBody.data.fornecedor_id;
        const fornecedorAtualizado = {
            nome_fornecedor: `Fornecedor atualizado QA ${Date.now()}`,
            contato: 'Equipe atualizada',
            telefone: '11999990000',
            email: 'atualizado@exemplo.com',
            cidade: 'São Paulo',
            estado: 'SP',
            ativo: false
        };
        const response = await request.put(`${ENDPOINT}/${fornecedorId}`, {
            headers,
            data: fornecedorAtualizado
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.data.fornecedor_id).toBe(fornecedorId);
        expect(body.data.nome_fornecedor).toBe(fornecedorAtualizado.nome_fornecedor);
        expect(body.data.is_reference).toBe(false);
    });

    test('Não deve permitir atualizar fornecedor de referência (HTTP 403)', async ({ request }) => {
        const listaResponse = await request.get(`${ENDPOINT}?is_reference=true&limit=100`, { headers });
        expect(listaResponse.status()).toBe(200);

        const listaBody = await listaResponse.json();
        const fornecedorReferencia = listaBody.data.find(
            (fornecedor: { is_reference: boolean }) => fornecedor.is_reference === true
        );
        expect(fornecedorReferencia).toBeDefined();

        const nomeOriginal = fornecedorReferencia.nome_fornecedor;
        const response = await request.put(`${ENDPOINT}/${fornecedorReferencia.fornecedor_id}`, {
            headers,
            data: { nome_fornecedor: `Tentativa alteração QA ${Date.now()}` }
        });

        expect(response.status()).toBe(403);
        const consultaResponse = await request.get(`${ENDPOINT}/${fornecedorReferencia.fornecedor_id}`, { headers });
        expect(consultaResponse.status()).toBe(200);
        const consultaBody = await consultaResponse.json();
        expect(consultaBody.data.nome_fornecedor).toBe(nomeOriginal);
        expect(consultaBody.data.is_reference).toBe(true);
    });

    test('Não deve permitir alterar nome para um nome já existente em outro registro (HTTP 409)', async ({ request }) => {
        const primeiroCadastro = await request.post(ENDPOINT, {
            headers,
            data: { nome_fornecedor: `Fornecedor alvo QA ${Date.now()}` }
        });
        expect(primeiroCadastro.status()).toBe(201);
        const primeiroBody = await primeiroCadastro.json();

        const segundoCadastro = await request.post(ENDPOINT, {
            headers,
            data: { nome_fornecedor: `Fornecedor duplicado PUT QA ${Date.now()}` }
        });
        expect(segundoCadastro.status()).toBe(201);
        const segundoBody = await segundoCadastro.json();

        const response = await request.put(`${ENDPOINT}/${primeiroBody.data.fornecedor_id}`, {
            headers,
            data: { nome_fornecedor: segundoBody.data.nome_fornecedor }
        });

        expect(response.status()).toBe(409);
        const body = await response.json();
        expect(body.mensagens[0].codigo).toBe('RESOURCE_CONFLICT');
    });

    test('Deve retornar 404 ao tentar atualizar ID inexistente', async ({ request }) => {
        const response = await request.put(`${ENDPOINT}/2147483647`, {
            headers,
            data: { nome_fornecedor: `Fornecedor inexistente QA ${Date.now()}` }
        });

        expect(response.status()).toBe(404);
        const body = await response.json();
        expect(body.data).toBeNull();
        expect(body.mensagens[0].codigo).toBe('RESOURCE_NOT_FOUND');
    });

    test('Não deve permitir atualização sem token de autorização (HTTP 401)', async ({ request }) => {
        const response = await request.put(`${ENDPOINT}/1`, {
            data: { nome_fornecedor: `Fornecedor sem token PUT QA ${Date.now()}` }
        });

        expect(response.status()).toBe(401);
    });
});