exports.up = async function(knex){
  await knex.raw('CREATE EXTENSION IF NOT EXISTS "pgcrypto";');
  await knex.schema.createTable('users', t=>{
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.string('name');
    t.string('email').unique().notNullable();
    t.string('phone');
    t.string('password').notNullable();
    t.string('role').notNullable().defaultTo('client');
    t.timestamp('created_at').defaultTo(knex.fn.now());
  });

  await knex.schema.createTable('products', t=>{
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.string('title').notNullable();
    t.text('short_description');
    t.integer('price').notNullable();
    t.string('currency').defaultTo('HTG');
    t.string('category');
    t.integer('stock').defaultTo(0);
    t.jsonb('images').defaultTo('[]');
    t.jsonb('specs').defaultTo('{}');
    t.timestamp('created_at').defaultTo(knex.fn.now());
  });

  await knex.schema.createTable('orders', t=>{
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    t.jsonb('items').notNullable();
    t.integer('total').notNullable();
    t.string('status').defaultTo('Reçu');
    t.timestamp('created_at').defaultTo(knex.fn.now());
  });

  await knex.schema.createTable('repairs', t=>{
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    t.text('description');
    t.jsonb('photos').defaultTo('[]');
    t.string('status').defaultTo('Reçu');
    t.jsonb('notes').defaultTo('[]');
    t.timestamp('created_at').defaultTo(knex.fn.now());
  });

  await knex.schema.createTable('messages', t=>{
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    t.string('from');
    t.text('text');
    t.timestamp('created_at').defaultTo(knex.fn.now());
  });
};

exports.down = async function(knex){
  await knex.schema.dropTableIfExists('messages');
  await knex.schema.dropTableIfExists('repairs');
  await knex.schema.dropTableIfExists('orders');
  await knex.schema.dropTableIfExists('products');
  await knex.schema.dropTableIfExists('users');
};
