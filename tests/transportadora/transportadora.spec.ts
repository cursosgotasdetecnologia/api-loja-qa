import { test, expect } from '@playwright/test';



test.describe('Fluxo CRUD de Transportadoras', () => {

    let token: string;

    let transportadoraId: number;

    const novaTransportadora = {
        nome_transportadora: `Entrega QA recuperado ${Date.now()}`,
        telefone: '21987654321',
        prazo_medio_dias: 15,
        ativo: true
    };

    const transportadoraAtualizada = {
        nome_transportadora: `Entrega QA atualizada ${Date.now()}`,
        telefone: '31987654321',
        prazo_medio_dias: 7,
        ativo: false
    };



    test.beforeEach(async ({ request }) => {
        const tokenResponse = await request.post('/api/v1/token');

        expect(tokenResponse.ok()).toBe(true);

        const tokenBody = await tokenResponse.json();
        token = tokenBody.data.token;
    });

    test('Cadastrar transportadora e capturar o ID', async ({ request }) => {

        const cadastroResponse = await request.post('/api/v1/transportadoras', {
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: novaTransportadora
        });

        expect(cadastroResponse.status()).toBe(201);

        const cadastroBody = await cadastroResponse.json();

        transportadoraId = cadastroBody.data.transportadora_id;
        console.log('ID da transportadora criada:', transportadoraId);

        expect(transportadoraId).toBeGreaterThan(0);

        expect(cadastroBody.data.is_reference).toBe(false);
        expect(cadastroBody.mensagens).toEqual([]);
    });


    test('Consultar transportadora pelo ID', async ({ request }) => {

        const consultaResponse = await request.get(`/api/v1/transportadoras/${transportadoraId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        expect(consultaResponse.status()).toBe(200);


        const consultaBody = await consultaResponse.json();

        expect(consultaBody.data.transportadora_id).toBe(transportadoraId);
        expect(consultaBody.data.nome_transportadora).toBe(novaTransportadora.nome_transportadora);
        expect(consultaBody.data.telefone).toBe(novaTransportadora.telefone);
        expect(consultaBody.data.prazo_medio_dias).toBe(novaTransportadora.prazo_medio_dias);
        expect(consultaBody.data.ativo).toBe(novaTransportadora.ativo);
        expect(consultaBody.data.is_reference).toBe(false);
        expect(consultaBody.mensagens).toEqual([]);
    });


    test('Atualizar transportadora pelo ID', async ({ request }) => {

        const atualizacaoResponse = await request.put(`/api/v1/transportadoras/${transportadoraId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: transportadoraAtualizada
        });

        expect(atualizacaoResponse.status()).toBe(200);

        const atualizacaoBody = await atualizacaoResponse.json();

        expect(atualizacaoBody.data.transportadora_id).toBe(transportadoraId);
        expect(atualizacaoBody.data.nome_transportadora).toBe(transportadoraAtualizada.nome_transportadora);
        expect(atualizacaoBody.data.telefone).toBe(transportadoraAtualizada.telefone);
        expect(atualizacaoBody.data.prazo_medio_dias).toBe(transportadoraAtualizada.prazo_medio_dias);
        expect(atualizacaoBody.data.ativo).toBe(transportadoraAtualizada.ativo);
        expect(atualizacaoBody.data.is_reference).toBe(false);
        expect(atualizacaoBody.mensagens).toEqual([]);
    });

    test('Consultar atulização da transportadora pelo ID', async ({ request }) => {

        const consultaResponse = await request.get(`/api/v1/transportadoras/${transportadoraId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        expect(consultaResponse.status()).toBe(200);


        const consultaBody = await consultaResponse.json();


        expect(consultaBody.data.nome_transportadora).toBe(transportadoraAtualizada.nome_transportadora);
        expect(consultaBody.data.telefone).toBe(transportadoraAtualizada.telefone);
        expect(consultaBody.data.prazo_medio_dias).toBe(transportadoraAtualizada.prazo_medio_dias);
        expect(consultaBody.data.ativo).toBe(transportadoraAtualizada.ativo);

    });

    test('Excluir transportadora pelo ID', async ({ request }) => {

        const exclusaoResponse = await request.delete(`/api/v1/transportadoras/${transportadoraId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        expect(exclusaoResponse.status()).toBe(200);

        const exclusaoBody = await exclusaoResponse.json();

        expect(exclusaoBody.data.transportadora_id).toBe(transportadoraId);
        expect(exclusaoBody.data.deleted).toBe(true);
        expect(exclusaoBody.mensagens).toEqual([]);

    });

    test('Consultar exclusão da transportadora pelo ID', async ({ request }) => {

        const consultaResponse = await request.get(`/api/v1/transportadoras/${transportadoraId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        expect(consultaResponse.status()).toBe(404);


        const consultaBody = await consultaResponse.json();


        expect(consultaBody.data).toBeNull();
        expect(consultaBody.mensagens[0].codigo).toBe('RESOURCE_NOT_FOUND');
        expect(consultaBody.mensagens[0].texto).toBe('Registro não encontrado.');

    });

});