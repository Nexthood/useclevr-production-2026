"use strict";exports.id=29381,exports.ids=[29381,68814],exports.modules={21949:(a,b,c)=>{c.d(b,{EA:()=>f,Jj:()=>g,eu:()=>h,xL:()=>i});var d=c(981630);let e=process.env.EMAIL_FROM||"UseClevr <no-reply@useclevr.com>";async function f(a){let{to:b,planName:c,billingInterval:d,amount:e,currency:f,activatedAt:g,nextBillingDate:h,dashboardUrl:i}=a,k=`Your ${c} subscription is now active`,l=new Intl.NumberFormat("en-US",{style:"currency",currency:f}).format(e),m=`
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <h1 style="margin: 0; color: #0ea5e9;">UseClevr</h1>
  </div>

  <h2 style="color: #1a1a1a;">Your ${c} subscription is now active!</h2>

  <p>Thank you for subscribing to UseClevr ${c}. Your subscription has been successfully activated.</p>

  <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Plan</td>
        <td style="padding: 8px 0; font-weight: 600;">${c}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Billing</td>
        <td style="padding: 8px 0;">${d}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Amount</td>
        <td style="padding: 8px 0;">${l}/${"monthly"===d?"month":"year"}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Activated</td>
        <td style="padding: 8px 0;">${new Date(g).toLocaleDateString()}</td>
      </tr>
      ${h?`
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Next billing</td>
        <td style="padding: 8px 0;">${new Date(h).toLocaleDateString()}</td>
      </tr>
      `:""}
    </table>
  </div>

  <p>Your UseClevr subscription gives you access to AI-powered business analytics that transforms your business data into KPIs, visualizations, trends, and actionable insights. Available features depend on your selected plan.</p>

  <div style="text-align: center; margin: 30px 0;">
    <a href="${i}" style="display: inline-block; background: #0ea5e9; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600;">Go to Dashboard</a>
  </div>

  <p style="color: #64748b; font-size: 14px;">
    You can manage your subscription at any time from your <a href="${i}" style="color: #0ea5e9;">subscription settings</a>.
  </p>

  <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;">

  <p style="color: #94a3b8; font-size: 12px;">
    This email was sent to ${b}. If you have questions, contact us at support@useclevr.com.
  </p>
</body>
</html>
`;return j({to:b,subject:k,html:m,text:`
Your ${c} subscription is now active!

Thank you for subscribing to UseClevr ${c}. Your subscription has been successfully activated.

Plan: ${c}
Billing: ${d}
Amount: ${l}/${"monthly"===d?"month":"year"}
Activated: ${new Date(g).toLocaleDateString()}
${h?`Next billing: ${new Date(h).toLocaleDateString()}`:""}

Your UseClevr subscription gives you access to AI-powered business analytics that transforms your business data into KPIs, visualizations, trends, and actionable insights.

Go to your dashboard: ${i}

You can manage your subscription at any time from your subscription settings.
`,emailType:"subscription_activation"})}async function g(a){let{to:b,planName:c,canceledAt:d,datasetsPreserved:e,purchasedCreditsPreserved:f,dashboardUrl:g}=a,h=`Your ${c} subscription has been cancelled`,i=`
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <h1 style="margin: 0; color: #0ea5e9;">UseClevr</h1>
  </div>

  <h2 style="color: #1a1a1a;">Subscription Cancelled</h2>

  <p>Your ${c} subscription has been cancelled. Your account has been transitioned to the Free plan.</p>

  <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Previous Plan</td>
        <td style="padding: 8px 0; font-weight: 600;">${c}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Cancelled</td>
        <td style="padding: 8px 0;">${new Date(d).toLocaleDateString()}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Datasets</td>
        <td style="padding: 8px 0;">${e?"Preserved":"Removed"}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Purchased Credits</td>
        <td style="padding: 8px 0;">${f?"Preserved":"Removed"}</td>
      </tr>
    </table>
  </div>

  <p>Your existing datasets have been preserved. You can continue to use UseClevr with the Free plan, which includes:</p>
  <ul>
    <li>Up to 2 datasets</li>
    <li>5,000 rows per dataset</li>
    <li>Basic AI analysis features</li>
  </ul>

  <p>Your purchased credits (if any) remain available for use.</p>

  <div style="text-align: center; margin: 30px 0;">
    <a href="${g}" style="display: inline-block; background: #0ea5e9; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600;">Go to Dashboard</a>
  </div>

  <p style="color: #64748b; font-size: 14px;">
    We hope you enjoyed your time on the ${c} plan. You're welcome to upgrade again anytime from your <a href="${g}" style="color: #0ea5e9;">subscription settings</a>.
  </p>

  <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;">

  <p style="color: #94a3b8; font-size: 12px;">
    This email was sent to ${b}. If you have questions, contact us at support@useclevr.com.
  </p>
</body>
</html>
`;return j({to:b,subject:h,html:i,text:`
Subscription Cancelled

Your ${c} subscription has been cancelled. Your account has been transitioned to the Free plan.

Previous Plan: ${c}
Cancelled: ${new Date(d).toLocaleDateString()}
Datasets: ${e?"Preserved":"Removed"}
Purchased Credits: ${f?"Preserved":"Removed"}

Your existing datasets have been preserved. You can continue to use UseClevr with the Free plan, which includes up to 2 datasets, 5,000 rows per dataset, and basic AI analysis features.

Your purchased credits (if any) remain available for use.

Go to your dashboard: ${g}

We hope you enjoyed your time on the ${c} plan. You're welcome to upgrade again anytime.
`,emailType:"subscription_cancellation"})}async function h(a){let{to:b,planName:c,currentPeriodEnd:d,dashboardUrl:e}=a,f=`Your ${c} subscription will cancel at period end`,g=`
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <h1 style="margin: 0; color: #0ea5e9;">UseClevr</h1>
  </div>

  <h2 style="color: #1a1a1a;">Subscription Cancellation Scheduled</h2>

  <p>Your ${c} subscription is scheduled to cancel at the end of your billing period.</p>

  <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Current Plan</td>
        <td style="padding: 8px 0; font-weight: 600;">${c}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Access Until</td>
        <td style="padding: 8px 0;">${new Date(d).toLocaleDateString()}</td>
      </tr>
    </table>
  </div>

  <p>Your ${c} benefits will remain active until ${new Date(d).toLocaleDateString()}. After that, your account will transition to the Free plan.</p>

  <p>You can cancel this scheduled cancellation anytime before the period ends.</p>

  <div style="text-align: center; margin: 30px 0;">
    <a href="${e}" style="display: inline-block; background: #0ea5e9; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600;">Go to Dashboard</a>
  </div>

  <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;">

  <p style="color: #94a3b8; font-size: 12px;">
    This email was sent to ${b}. If you have questions, contact us at support@useclevr.com.
  </p>
</body>
</html>
`;return j({to:b,subject:f,html:g,text:`
Subscription Cancellation Scheduled

Your ${c} subscription is scheduled to cancel at the end of your billing period.

Current Plan: ${c}
Access Until: ${new Date(d).toLocaleDateString()}

Your ${c} benefits will remain active until ${new Date(d).toLocaleDateString()}. After that, your account will transition to the Free plan.

You can cancel this scheduled cancellation anytime before the period ends.

Go to your dashboard: ${e}
`,emailType:"subscription_cancellation_scheduled"})}async function i(a){let{to:b,creditsGranted:c,amount:d,currency:e,purchasedAt:f,providerPaymentId:g,dashboardUrl:h,receiptUrl:i,invoicePdfUrl:k,invoiceUrl:l,newPurchasedBalance:m}=a,n=new Intl.NumberFormat("en-US",{style:"currency",currency:e}).format(d),o=`
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <h1 style="margin: 0; color: #0ea5e9;">UseClevr</h1>
  </div>

  <h2 style="color: #1a1a1a;">Credits Added Successfully</h2>

  <p>Thank you for your purchase! ${c.toLocaleString()} credits have been added to your UseClevr account.</p>

  <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Credits Added</td>
        <td style="padding: 8px 0; font-weight: 600; font-size: 18px;">${c.toLocaleString()}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Amount Paid</td>
        <td style="padding: 8px 0; font-weight: 600;">${n}</td>
      </tr>
      ${"number"==typeof m?`
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Purchased Credit Balance</td>
        <td style="padding: 8px 0; font-weight: 600;">${m.toLocaleString()} credits</td>
      </tr>
      `:""}
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Date</td>
        <td style="padding: 8px 0;">${new Date(f).toLocaleDateString()}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Reference</td>
        <td style="padding: 8px 0; font-family: monospace; font-size: 12px;">${g}</td>
      </tr>
    </table>
  </div>

  <p><strong>Important:</strong> Purchased credits are non-refundable and do not expire. They are available immediately and will be used after your monthly included credits are exhausted.</p>

  ${i||k||l?`
  <p style="color: #64748b; font-size: 14px;">Your payment documentation from Stripe:</p>
  <ul style="color: #64748b; font-size: 14px; padding-left: 20px;">
    ${i?`<li><a href="${i}" style="color: #0ea5e9;">View Stripe receipt</a></li>`:""}
    ${k?`<li><a href="${k}" style="color: #0ea5e9;">Download invoice PDF (Invoice / Rechnung)</a></li>`:""}
    ${l?`<li><a href="${l}" style="color: #0ea5e9;">View invoice</a></li>`:""}
  </ul>
  `:`
  <p style="color: #64748b; font-size: 14px;">Your Stripe payment receipt and invoice are available from your subscription settings on the dashboard.</p>
  `}

  <div style="text-align: center; margin: 30px 0;">
    <a href="${h}" style="display: inline-block; background: #0ea5e9; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600;">Go to Dashboard</a>
  </div>

  <p style="color: #64748b; font-size: 14px;">
    You can view your purchase history and manage your account from your <a href="${h}" style="color: #0ea5e9;">subscription settings</a>.
  </p>

  <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;">

  <p style="color: #94a3b8; font-size: 12px;">
    This email was sent to ${b}. If you have questions, contact us at support@useclevr.com.
  </p>
</body>
</html>
`;return j({to:b,subject:"Your UseClevr credit purchase is confirmed",html:o,text:`
Credits Added Successfully

Thank you for your purchase! ${c.toLocaleString()} credits have been added to your UseClevr account.

Credits Added: ${c.toLocaleString()}
Amount Paid: ${n}
${"number"==typeof m?`Purchased Credit Balance: ${m.toLocaleString()} credits
`:""}Date: ${new Date(f).toLocaleDateString()}
Reference: ${g}

Important: Purchased credits are non-refundable and do not expire. They are available immediately and will be used after your monthly included credits are exhausted.

Payment documentation from Stripe:
${i?`View Stripe receipt: ${i}
`:""}${k?`Download invoice PDF (Invoice / Rechnung): ${k}
`:""}${l?`View invoice: ${l}
`:""}
Go to your dashboard: ${h}

You can view your purchase history and manage your account from your subscription settings.
`,emailType:"credit_purchase",from:"UseClevr <no-reply@useclevr.com>"})}async function j(a){let b=process.env.RESEND_API_KEY?.trim();if(!b)return"console"===process.env.EMAIL_PROVIDER?((0,d.cY)(`[Email] ${a.emailType} email (console mode)`,{to:a.to,subject:a.subject}),{success:!0}):(console.error(`[Email] ${a.emailType} failed: RESEND_API_KEY not configured`),{success:!1,error:"RESEND_API_KEY not configured"});try{let c=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${b}`,"Content-Type":"application/json"},body:JSON.stringify({from:a.from||e,to:a.to,subject:a.subject,text:a.text,html:a.html})}),d=await c.json().catch(()=>({})),f="string"==typeof d?.id?d.id:"";if(console.warn(`[Email] ${a.emailType} result`,{status:c.status,ok:c.ok,messageIdReturned:!!f}),!c.ok){let b=d?.message||d?.error||`HTTP ${c.status}`;return console.error(`[Email] ${a.emailType} failed:`,b),{success:!1,error:b}}return{success:!0,messageId:f}}catch(c){let b=c instanceof Error?c.message:"Unknown error";return console.error(`[Email] ${a.emailType} exception:`,b),{success:!1,error:b}}}},929381:(a,b,c)=>{c.a(a,async(a,d)=>{try{c.r(b),c.d(b,{handleSubscriptionEvent:()=>s,syncCheckoutSessionActivation:()=>t,syncSubscription:()=>u});var e=c(190598),f=c(613858),g=c(992820),h=c(837973),i=c(119931),j=c(968814),k=c(905084),l=c(898606),m=c(963738),n=c(945976),o=c(300563),p=c(21949),q=a([f,g,h,k]);[f,g,h,k]=q.then?(await q)():q;let G=null,H=new Set(["checkout.session.completed","customer.subscription.created","customer.subscription.updated","customer.subscription.deleted"]),I=new Set(["canceled","incomplete_expired","unpaid","past_due"]),J=new Set(["canceled","incomplete_expired","unpaid","past_due","ended"]),K=new Set(["pro","business"]);async function r(a){let b="string"==typeof a.tier?a.tier:null;if(a.userId&&b&&K.has(b)&&"active"===a.subscriptionStatus)try{let c=await (0,k.c5)({referredUserId:a.userId,tier:b,evidence:a.evidence});console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] referral_paid_conversion",{confirmed:c.confirmed,reason:c.confirmed?void 0:c.reason,userId:a.userId,tier:b})}catch(b){console.error("[STRIPE_SUBSCRIPTION_LIFECYCLE] referral_paid_conversion_failed",{userId:a.userId,error:b instanceof Error?b.message:String(b)})}}async function s(a){if(!H.has(a.type))return{synced:!1,reason:`Unhandled event type: ${a.type}`};if(console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] event_received",{eventType:a.type,eventId:a.id,eventCreated:a.created}),"checkout.session.completed"===a.type){let b=await v(a.data.object,{allowReferralConversion:!0,eventId:a.id});return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] checkout_completed",{synced:b.synced,reason:b.reason}),b}let b=a.data.object;return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] subscription_event",{eventType:a.type,subscriptionId:b.id,customerId:C(b.customer),stripeStatus:b.status,metadataHasUserId:!!b.metadata?.userId,metadataHasUserEmail:!!b.metadata?.userEmail,metadataHasSubscriptionTier:!!b.metadata?.subscriptionTier}),w(b,a.type,void 0,{allowReferralConversion:!0,eventId:a.id})}async function t(a){return v(a)}async function u(a,b,c){return w(a,b,c)}async function v(a,b){if(console.warn("[SUBSCRIPTION_RECOVERY] checkout_session_sync_started",{sessionId:a.id,mode:a.mode,paymentStatus:a.payment_status,hasSubscription:!!a.subscription,metadataHasUserId:!!a.metadata?.userId,metadataHasSubscriptionTier:!!a.metadata?.subscriptionTier}),"subscription"!==a.mode)return{synced:!1,reason:`Checkout mode is ${a.mode||"unknown"}.`};let c=C(a.customer),d=C(a.subscription),h=(0,j.getCheckoutSessionUserId)(a),k=a.customer_details?.email||a.customer_email||a.metadata?.userEmail||null;if(console.warn("[SUBSCRIPTION_RECOVERY] checkout_session_identifiers",{customerId:c,subscriptionId:d,userId:h,userEmail:k,lookupStrategy:!(0,j.usesAvouchClientReference)(a)&&a.client_reference_id?"client_reference_id":"metadata_userId"}),!c)return{synced:!1,reason:"Checkout session has no customer ID."};let n=(0,f.getDb)();if(!n)return{synced:!1,reason:"Database unavailable."};let q={stripeCustomerId:c,updatedAt:new Date};d&&(q.stripeSubscriptionId=d);let s=null;if(d)z(q,s=await (function(){if(G)return G;let a=process.env.STRIPE_SECRET_KEY;if(!a)throw Error("STRIPE_SECRET_KEY is not configured.");return G=new o.A(a,{})})().subscriptions.retrieve(d),a.metadata);else{let b=A(a.metadata);b&&(q.subscriptionTier=b)}let t=await x({customerId:c,userId:h,userEmail:k});if(t)console.warn("[SUBSCRIPTION_RECOVERY] checkout_session_profile_found",{profileId:t.id,currentDBTier:t.subscriptionTier,stripeCustomerIdPresent:!!t.stripeCustomerId}),y(q,q.subscriptionTier,t.subscriptionTier),await n.update(l.profiles).set(q).where((0,m.eq)(l.profiles.id,t.id));else{if(!h)return{synced:!1,reason:`No profile for Stripe customer ${c}.`};let a=await n.query.users.findFirst({where:(0,m.eq)(l.users.id,h),columns:{id:!0,email:!0,name:!0}});if(!a)return{synced:!1,reason:`No user for checkout reference ${h}.`};await n.insert(l.profiles).values({id:`profile_${(0,e.A)()}`,userId:h,email:k||a.email,fullName:a.name,...q})}let u=h||t?.userId;if(u&&await B(u,q.subscriptionTier,t?.subscriptionTier),!u)return{synced:!0};await (0,g.L1)({userId:u,userEmail:k||t?.email,type:"subscribed",feature:"subscription",title:"Checkout completed",description:s?`Subscription status is ${s.status}.`:"Stripe checkout completed.",metadata:{stripeCustomerId:c,stripeSubscriptionId:d,stripeSessionId:a.id}}),b?.allowReferralConversion&&await r({userId:u,tier:q.subscriptionTier??t?.subscriptionTier,subscriptionStatus:s?.status??null,evidence:{eventId:b.eventId??null,sessionId:a.id,subscriptionId:d,customerId:c}});let v=q.subscriptionTier,w=t?.subscriptionTier||null;if(("free"===w||null===w)&&("pro"===v||"business"===v)&&s&&k){let a=t?.userId||h;if(a){let b=await D({email:k,userId:a},"activation");if(b.shouldSend){let b=process.env.NEXT_PUBLIC_APP_URL||"https://useclevr.com/app",c=(0,i.Fg)(s.items.data[0]?.price?.id||""),d=s.items.data[0]?.price?.unit_amount?s.items.data[0].price.unit_amount/100:"business"===v?80:40,e=s.items.data[0]?.price?.currency||"eur",f=s.current_period_end?new Date(1e3*s.current_period_end).toISOString():void 0;(await (0,p.EA)({to:k,planName:"business"===v?"Business":"Pro",billingInterval:"yearly"===c?"yearly":"monthly",amount:d,currency:e.toUpperCase(),activatedAt:new Date().toISOString(),nextBillingDate:f,dashboardUrl:`${b}/app/settings/subscription`})).success&&await E(a,"activation")}else console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] checkout_activation_email_skipped_idempotent",{userId:a,reason:b.reason})}}return{synced:!0}}async function w(a,b,c,d){var e;if(console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] sync_started",{eventType:b,subscriptionId:a.id}),null==a.customer)return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] sync_failed",{reason:"no_customer_id"}),{synced:!1,reason:"Subscription event has no customer ID."};let h=C(a.customer);if(!h)return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] sync_failed",{reason:"invalid_customer_id"}),{synced:!1,reason:"Subscription event has no customer ID."};let k=a.status,n=a.metadata?.userId||null,o=a.metadata?.userEmail||null,p=(0,f.getDb)();if(!p)return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] sync_failed",{reason:"database_unavailable"}),{synced:!1,reason:"Database unavailable."};let q=await x({customerId:h,userId:n,userEmail:o});if(!q&&c&&(q=await x({customerId:h,userId:c,userEmail:o})),!q)return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] profile_not_found",{customerId:h,userIdFromMetadata:n,userEmailFromMetadata:o,authenticatedUserId:c}),{synced:!1,reason:`No profile for customer ${h}`};let s=q.subscriptionTier,t=a.items.data[0]?.price?.id??null,u=t?(0,i._Q)(t):null,v=A(a.metadata),w="pro"===u||"business"===u||!t&&("pro"===v||"business"===v),D="customer.subscription.deleted"===b||J.has(a.status)||I.has(a.status),E="pro"===s||"business"===s;if(w&&!D&&!E)try{let c=await (0,j.retrieveStripeSubscription)(a.id);(c.status!==a.status||c.cancel_at_period_end!==a.cancel_at_period_end)&&console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] stale_event_reconciled",{eventType:b,eventId:d?.eventId??null,subscriptionId:a.id,eventStatus:a.status,liveStatus:c.status}),a=c}catch(e){let c=e instanceof Error?e.message:String(e);if(c.includes("resource_missing")||c.includes("No such subscription")||c.includes("not found"))return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] stale_activation_dropped",{eventType:b,eventId:d?.eventId??null,subscriptionId:a.id,reason:"subscription_missing_at_stripe"}),{synced:!1,reason:"Subscription no longer exists at Stripe."};throw e}console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] profile_found",{profileId:q.id,userId:q.userId,currentDBTier:s,stripeCustomerIdPresent:!!q.stripeCustomerId,stripeSubscriptionIdPresent:!!q.stripeSubscriptionId,subscriptionStatus:k,stripePriceId:t,mappedUseClevrTier:u,metadataTier:v,eventType:b});let G={stripeCustomerId:h,stripeSubscriptionId:a.id,stripeStatus:k,updatedAt:new Date};z(G,a,void 0,b),y(G,G.subscriptionTier,s),console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] db_update",{dbUpdateAttempted:!!(G.stripeCustomerId||G.stripeSubscriptionId),previousTier:s,newTier:G.subscriptionTier,stripeStatus:G.stripeStatus,eventType:b});let H=q.id;await p.update(l.profiles).set(G).where((0,m.eq)(l.profiles.id,H));let K=G.subscriptionTier??s;console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] db_update_succeeded",{tierAfterUpdate:K,previousTier:s,eventType:b}),await B(q.userId,G.subscriptionTier,q.subscriptionTier),console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] billing_access_refreshed",{previousTier:s,newTier:K,tierChanged:K!==s,eventType:b}),d?.allowReferralConversion&&await r({userId:q.userId,tier:K,subscriptionStatus:k,evidence:{eventId:d.eventId??null,sessionId:null,subscriptionId:a.id,customerId:h}});let L=await F({previousTier:s,newTier:K,profile:q,sub:a,eventType:b});return await (0,g.L1)({userId:q.userId,userEmail:q.email,type:K!==s?"subscription_changed":"subscription_updated",feature:"subscription",title:"customer.subscription.deleted"===(e=b)?"Subscription ended":"customer.subscription.updated"===e?"Subscription updated":"Subscription started",description:`Subscription status is ${k}.`,metadata:{stripeStatus:k,stripePriceId:G.stripePriceId??null,stripeSubscriptionId:a.id,previousTier:s,newTier:K}}),console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] sync_completed",{finalResolvedEntitlementTier:K,previousTier:s,tierChanged:K!==s,synced:!0,eventType:b,emailSent:L.sent,emailError:L.error}),{synced:!0}}async function x({customerId:a,userId:b,userEmail:c}){let d=(0,f.getDb)();if(!d)return null;if(b){let e=await d.query.profiles.findFirst({where:(0,m.eq)(l.profiles.userId,b)});if(e)return e;if(a){let c=await d.query.profiles.findFirst({where:(0,m.Uo)((0,m.eq)(l.profiles.stripeCustomerId,a),(0,m.eq)(l.profiles.userId,b))});if(c)return c}if(c){let a=await d.query.profiles.findFirst({where:(0,m.Uo)((0,m.eq)(l.profiles.email,c),(0,m.eq)(l.profiles.userId,b))});if(a)return a}return null}return a?d.query.profiles.findFirst({where:(0,m.eq)(l.profiles.stripeCustomerId,a)}):c?d.query.profiles.findFirst({where:(0,m.eq)(l.profiles.email,c)}):null}function y(a,b,c){if("pro"===b||"business"===b){a.lastPaidSubscriptionTier=b,a.subscriptionEndedAt=null;return}"free"===b&&("pro"===c||"business"===c)&&(a.subscriptionEndedAt=new Date)}function z(a,b,c,d){let e=b.items.data[0]?.price.id??null,f="current_period_end"in b&&"number"==typeof b.current_period_end?new Date(1e3*b.current_period_end):null;a.stripeStatus=b.status,e&&(a.stripePriceId=e);let g="customer.subscription.deleted"===d;if(g||J.has(b.status))a.subscriptionTier="free",console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] subscription_terminated",{eventType:d,subscriptionId:b.id,status:b.status,isDeletedEvent:g,resolvedTier:"free"});else{var h;let d=(e?(h=e,(0,i._Q)(h)):null)||A(b.metadata)||A(c);d&&(a.subscriptionTier=d),I.has(b.status)&&(a.subscriptionTier="free")}f&&(a.stripeCurrentPeriodEnd=f)}function A(a){let b=a?.subscriptionTier||a?.tier||a?.plan||a?.billingPlanId||a?.productId||null;if(!b)return null;let c=b.trim().toLowerCase();return"business"===c||"business_monthly"===c||"business_annual"===c?"business":"pro"===c||"pro_monthly"===c||"pro_annual"===c?"pro":null}async function B(a,b,c){("free"===b||"pro"===b||"business"===b)&&b!==c&&await (0,h.L9)(a,b),(0,n.revalidatePath)("/app"),(0,n.revalidatePath)("/app/settings"),(0,n.revalidatePath)("/app/settings/subscription"),(0,n.revalidatePath)("/app/settings/checkout"),(0,n.revalidatePath)("/app/upload"),(0,n.revalidatePath)("/app/datasets"),(0,n.revalidatePath)("/app/accountancy"),(0,n.revalidatePath)("/app/prebookkeeping")}function C(a){return a?"string"==typeof a?a:a.id||null:null}async function D(a,b){let c=(0,f.getDb)();if(!c)return{shouldSend:!0,reason:"no_db"};let d=await c.query.profiles.findFirst({where:(0,m.eq)(l.profiles.userId,a.userId),columns:{lastSubscriptionActivationEmailSent:!0,lastSubscriptionCancellationEmailSent:!0,lastSubscriptionCancellationScheduledEmailSent:!0}});if(!d)return{shouldSend:!0,reason:"no_profile"};let e=new Date(new Date().getTime()-3e5);if("activation"===b){if(d.lastSubscriptionActivationEmailSent&&d.lastSubscriptionActivationEmailSent>e)return{shouldSend:!1,reason:"recently_sent"}}else if("cancellation"===b){if(d.lastSubscriptionCancellationEmailSent&&d.lastSubscriptionCancellationEmailSent>e)return{shouldSend:!1,reason:"recently_sent"}}else if("cancellation_scheduled"===b&&d.lastSubscriptionCancellationScheduledEmailSent&&d.lastSubscriptionCancellationScheduledEmailSent>e)return{shouldSend:!1,reason:"recently_sent"};return{shouldSend:!0,reason:"ok"}}async function E(a,b){let c=(0,f.getDb)();c&&await c.update(l.profiles).set({[({activation:"lastSubscriptionActivationEmailSent",cancellation:"lastSubscriptionCancellationEmailSent",cancellation_scheduled:"lastSubscriptionCancellationScheduledEmailSent"})[b]]:new Date}).where((0,m.eq)(l.profiles.userId,a))}async function F(a){let{previousTier:b,newTier:c,profile:d,sub:e,eventType:f}=a,g=d.email;if(!g)return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] email_skipped_no_email",{userId:d.userId}),{sent:!1,error:"no_email"};let h=process.env.NEXT_PUBLIC_APP_URL||"https://useclevr.com/app",j=b!==c&&void 0!==c,k="customer.subscription.updated"===f&&!0===e.cancel_at_period_end&&("pro"===c||"business"===c);if(j&&("free"===b||null===b)&&("pro"===c||"business"===c)){let a=await D(d,"activation");if(!a.shouldSend)return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] activation_email_skipped_idempotent",{userId:d.userId,reason:a.reason}),{sent:!1,error:a.reason};let b="business"===c?"Business":"Pro",f=(0,i.Fg)(e.items.data[0]?.price?.id||""),j=e.items.data[0]?.price?.unit_amount?e.items.data[0].price.unit_amount/100:"business"===c?80:40,k=e.items.data[0]?.price?.currency||"eur",l=e.current_period_end?new Date(1e3*e.current_period_end).toISOString():void 0,m=await (0,p.EA)({to:g,planName:b,billingInterval:"yearly"===f?"yearly":"monthly",amount:j,currency:k.toUpperCase(),activatedAt:new Date().toISOString(),nextBillingDate:l,dashboardUrl:`${h}/app/settings/subscription`});return m.success&&await E(d.userId,"activation"),console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] activation_email_sent",{success:m.success,error:m.error,planName:b,to:g.substring(0,3)+"***"}),{sent:m.success,error:m.error}}if(j&&("pro"===b||"business"===b)&&"free"===c){let a=await D(d,"cancellation");if(!a.shouldSend)return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] cancellation_email_skipped_idempotent",{userId:d.userId,reason:a.reason}),{sent:!1,error:a.reason};let c=await (0,p.Jj)({to:g,planName:"business"===b?"Business":"Pro",canceledAt:new Date().toISOString(),datasetsPreserved:!0,purchasedCreditsPreserved:!0,dashboardUrl:`${h}/app/settings/subscription`});return c.success&&await E(d.userId,"cancellation"),console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] cancellation_email_sent",{success:c.success,error:c.error,planName:b,to:g.substring(0,3)+"***"}),{sent:c.success,error:c.error}}if(k){let a=await D(d,"cancellation_scheduled");if(!a.shouldSend)return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] scheduled_cancellation_email_skipped_idempotent",{userId:d.userId,reason:a.reason}),{sent:!1,error:a.reason};let b=await (0,p.eu)({to:g,planName:"business"===c?"Business":"Pro",currentPeriodEnd:e.current_period_end?new Date(1e3*e.current_period_end).toISOString():new Date().toISOString(),dashboardUrl:`${h}/app/settings/subscription`});return b.success&&await E(d.userId,"cancellation_scheduled"),console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] scheduled_cancellation_email_sent",{success:b.success,error:b.error,planName:c,to:g.substring(0,3)+"***"}),{sent:b.success,error:b.error}}return console.warn("[STRIPE_SUBSCRIPTION_LIFECYCLE] email_not_required",{previousTier:b,newTier:c,eventType:f,tierChanged:j}),{sent:!1,error:"not_required"}}d()}catch(a){d(a)}})},968814:(a,b,c)=>{c.r(b),c.d(b,{StripeCheckoutConfigurationError:()=>m,__stripeCheckoutTestHooks:()=>z,cancelStripeSubscription:()=>x,createStripeBillingPortalSession:()=>t,createStripeCheckoutSession:()=>n,getCheckoutSessionUserId:()=>k,getSubscriptionState:()=>w,listStripeCustomerSubscriptions:()=>r,readCheckoutReferrals:()=>i,resumeStripeSubscription:()=>y,retrieveStripeCheckoutSession:()=>s,retrieveStripeCustomerCountry:()=>p,retrieveStripeSubscription:()=>q,usesAvouchClientReference:()=>j});var d=c(300563);function e(a){return"string"==typeof a&&/^[\w-]{1,40}$/.test(a)}var f=c(119931);let g=null,h=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function i(a){return{endorselyReferral:a.get("endorsely_referral")?.value,avouchReferral:a.get("useclevr_affiliate_consent")?.value==="1"?a.get("sc_click")?.value:void 0}}function j(a){let b=a.metadata?.sc_click;return"subscription"===a.mode&&e(b)&&b===a.client_reference_id}function k(a){return j(a)?a.metadata?.userId||null:a.client_reference_id||a.metadata?.userId||null}function l(){if(g)return g;let a=process.env.STRIPE_SECRET_KEY;if(!a)throw Error("STRIPE_SECRET_KEY is not configured.");return g=new d.A(a,{})}class m extends Error{constructor(a,b){super(b),this.name="StripeCheckoutConfigurationError",this.code=a}}async function n({userId:a,userEmail:b,customerId:c,priceId:d,expectedCurrency:f,expectedAmountMinor:g,expectedInterval:i="month",plan:j,successUrl:k,cancelUrl:m,metadata:p,endorselyReferral:q,avouchReferral:r}){let s=l();await o(s,{priceId:d,expectedCurrency:f,expectedAmountMinor:g,expectedInterval:i,plan:j});let t=j?.startsWith("pro_")?"pro":j?.startsWith("business_")?"business":null,u={...p,userId:a,userEmail:b,subscriptionTier:t};delete u.sc_click;let v={...u};q&&h.test(q)&&(v.endorsely_referral=q);let w=!v.endorsely_referral&&e(r)?r:void 0,x={...c?{customer:c}:{customer_email:b},client_reference_id:w??a,metadata:w?{...v,sc_click:w}:v,subscription_data:{metadata:w?{...u,sc_click:w}:u},line_items:[{price:d,quantity:1}],mode:"subscription",success_url:k,cancel_url:m,allow_promotion_codes:!0},y=function(a){let b=a?.trim().toLowerCase();if("eur"===b||"gbp"===b||"usd"===b||"cad"===b)return b}(f);y&&(x.currency=y),x.adaptive_pricing={enabled:!1};let z=await s.checkout.sessions.create(x);if(!z.url)throw Error("Stripe did not return a checkout URL.");return z}async function o(a,b){let c=await a.prices.retrieve(b.priceId),d="business"===b.plan?"business":"pro";if(!c.active)throw new m(`${d}_price_inactive`,"The selected Stripe price is inactive.");if(!c.recurring||c.recurring.interval!==b.expectedInterval)throw new m("stripe_mode_mismatch",`The selected Stripe price must be a recurring ${"year"===b.expectedInterval?"yearly":"monthly"} subscription price.`);let e=b.expectedCurrency?.trim().toLowerCase();if(e&&c.currency.toLowerCase()!==e)throw new m("pro"===d?"invalid_pro_price_mapping":"invalid_business_price_mapping","The selected Stripe price currency does not match the selected market.");if("number"==typeof b.expectedAmountMinor&&c.unit_amount!==b.expectedAmountMinor)throw new m("pro"===d?"invalid_pro_price_mapping":"invalid_business_price_mapping","The selected Stripe price amount does not match the selected market.")}async function p(a){let b=l(),c=await b.customers.retrieve(a);return c.deleted?null:c.address?.country||c.shipping?.address?.country||null}async function q(a){return l().subscriptions.retrieve(a)}async function r(a){let b=l();return(await b.subscriptions.list({customer:a,limit:10})).data}async function s(a){return l().checkout.sessions.retrieve(a,{expand:["subscription","customer"]})}async function t({customerId:a,returnUrl:b}){return l().billingPortal.sessions.create({customer:a,return_url:b})}let u=new Set(["canceled","incomplete_expired","unpaid","ended"]),v=new Set(["active","trialing","past_due","paused"]);async function w(a){let b=l();try{let c=await b.subscriptions.retrieve(a),d=c.status,e=c.cancel_at_period_end,g=c.current_period_end,h=c.items.data[0]?.price?.id??null,i=null;if(h){let a=(0,f._Q)(h);a&&(i=a)}let j=u.has(d),k=v.has(d),l=!j&&(k||"trialing"===d);return{status:d,cancelAtPeriodEnd:!!e,currentPeriodEnd:g,priceId:h,tier:i,entitled:l}}catch(b){let a=b instanceof Error?b.message:String(b);if(a.includes("resource_missing")||a.includes("No such subscription")||a.includes("not found"))return{status:"missing",cancelAtPeriodEnd:!1,currentPeriodEnd:null,priceId:null,tier:null,entitled:!1};throw b}}async function x(a){return l().subscriptions.update(a,{cancel_at_period_end:!0})}async function y(a){return l().subscriptions.update(a,{cancel_at_period_end:!1})}let z={setStripeClientForTest(a){g=a}}}};