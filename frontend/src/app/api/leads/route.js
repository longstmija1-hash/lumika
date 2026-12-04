import { NextResponse } from 'next/server'

const REQUEST_TIMEOUT_MS = 15_000

function normalize(value) {
  return String(value ?? '').trim()
}

function validateLead(body) {
  const parentName = normalize(body.parentName)
  const phone = normalize(body.phone)
  const program = normalize(body.program)

  if (!parentName || !phone || !program) {
    return {
      ok: false,
      detail: 'Заполните обязательные поля',
    }
  }

  return {
    ok: true,
    data: {
      parentName,
      phone,
      program,
      social: normalize(body.social),
      tariff: normalize(body.tariff),
    },
  }
}

async function saveLeadToGoogleSheets(data) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim()
  if (!webhookUrl) {
    throw new Error('GOOGLE_SHEETS_WEBHOOK_URL is not configured')
  }

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: data.parentName,
      phone: data.phone,
      email: data.social,
      course: data.program,
      tariff: data.tariff,
      source: 'lumika.tech',
    }),
    redirect: 'follow',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })

  if (!response.ok) {
    const responseText = await response.text()
    console.error('Google Apps Script error', { status: response.status, body: responseText })
    throw new Error(`Google Apps Script returned HTTP ${response.status}`)
  }
}

async function saveLeadToAmoCRM(data) {
  const subdomain = process.env.AMOCRM_SUBDOMAIN?.trim()
  const accessToken = process.env.AMOCRM_ACCESS_TOKEN?.trim()

  if (!subdomain || !accessToken) {
    throw new Error('AMOCRM credentials are not configured')
  }

  const baseUrl = `https://${subdomain}.amocrm.ru/api/v4`
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  }

  const contactCustomFields = [
    {
      field_code: 'PHONE',
      values: [{ value: data.phone, enum_code: 'WORK' }],
    },
  ]

  if (data.social && data.social.includes('@') && !data.social.startsWith('@')) {
    contactCustomFields.push({
      field_code: 'EMAIL',
      values: [{ value: data.social, enum_code: 'WORK' }],
    })
  }

  const leadName = `Заявка с сайта: ${data.program} (${data.parentName})`

  const complexResponse = await fetch(`${baseUrl}/leads/complex`, {
    method: 'POST',
    headers,
    body: JSON.stringify([
      {
        name: leadName,
        _embedded: {
          contacts: [
            {
              name: data.parentName,
              custom_fields_values: contactCustomFields,
            },
          ],
          tags: [{ name: 'lumika.tech' }],
        },
      },
    ]),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })

  if (!complexResponse.ok) {
    const errText = await complexResponse.text()
    console.error('amoCRM complex lead error', { status: complexResponse.status, body: errText })
    throw new Error(`amoCRM returned HTTP ${complexResponse.status}`)
  }

  const createdLeads = await complexResponse.json()
  const leadId = createdLeads?.[0]?.id

  if (leadId) {
    const noteLines = [
      '📥 Новая заявка с сайта lumika.tech',
      `👤 Родитель: ${data.parentName}`,
      `📞 Телефон: ${data.phone}`,
      `💬 Соцсеть / Email: ${data.social || 'не указано'}`,
      `🎓 Программа: ${data.program}`,
      `💳 Тариф: ${data.tariff || 'не выбран'}`,
    ]

    await fetch(`${baseUrl}/leads/${leadId}/notes`, {
      method: 'POST',
      headers,
      body: JSON.stringify([
        {
          note_type: 'common',
          params: { text: noteLines.join('\n') },
        },
      ]),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    }).catch((err) => console.error('amoCRM note error:', err))
  }
}

export async function POST(request) {
  let body

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, detail: 'Некорректный JSON' }, { status: 400 })
  }

  const validation = validateLead(body)

  if (!validation.ok) {
    return NextResponse.json({ ok: false, detail: validation.detail }, { status: 422 })
  }

  const results = await Promise.allSettled([
    saveLeadToAmoCRM(validation.data),
    saveLeadToGoogleSheets(validation.data),
  ])

  const amoOk = results[0].status === 'fulfilled'
  const sheetsOk = results[1].status === 'fulfilled'

  if (!amoOk) console.error('amoCRM save failed:', results[0].reason)
  if (!sheetsOk) console.error('Google Sheets save failed:', results[1].reason)

  if (!amoOk && !sheetsOk) {
    return NextResponse.json(
      { ok: false, detail: 'Не удалось отправить заявку. Попробуйте ещё раз.' },
      { status: 502 },
    )
  }

  return NextResponse.json(
    { ok: true, message: 'Заявка успешно отправлена' },
    { status: 201 },
  )
}
