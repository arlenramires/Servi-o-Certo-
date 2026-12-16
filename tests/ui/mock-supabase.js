// UI contract double only. PostgreSQL/RLS are verified separately in database.test.mjs.
const state=window.testState={user:null,role:window.testRole||'cliente',requests:[],messages:[],messageReads:[],quotes:[],decisions:[],contracts:[],contractDecisions:[],executionEvents:[],arrivalEstimates:[],completionAdjustments:[],progressUpdates:[],scheduleChanges:[],ratings:[],cancellations:[],extras:[],disputes:[],inspections:[],declinedRequests:[],calls:[],applications:window.testApplications||[]};
let listener=()=>{};
state.emitAuth=(event,session=null)=>listener(event,session);
const response=data=>Promise.resolve({data,error:null});
const account={id:'10000000-0000-4000-8000-000000000001',email:'teste@example.invalid'};
class Query {
  constructor(table){this.table=table;this.filters=[];this.operation='select';}
  select(){return this;} eq(k,v){this.filters.push([k,v]);return this;} order(){return this;} limit(){return this;}
  range(from,to){this.rangeBounds=[from,to];return this;}
  in(k,v){this.filters.push([k,v]);return this;}
  maybeSingle(){this.single=true;return this;}
  insert(data){this.operation='insert';this.payload=data;return this;}
  upsert(data){this.operation='upsert';this.payload=data;return this;}
  then(resolve,reject){return this.execute().then(resolve,reject);}
  async execute(){
    state.calls.push({table:this.table,operation:this.operation,payload:this.payload,range:this.rangeBounds});
    if(this.operation==='select'&&this.table==='profiles'&&state.profileSelectError)return {data:null,error:state.profileSelectError};
    if(this.operation==='select'&&this.table==='professions'&&state.delayProfessionsSelect)await state.delayProfessionsSelect;
    if(this.operation==='select'&&this.table==='professions'&&state.professionsSelectError)return {data:null,error:state.professionsSelectError};
    if(this.operation==='select'&&this.table==='service_requests'&&state.delayServiceRequestsSelect)await state.delayServiceRequestsSelect;
    if(this.operation==='select'&&this.table==='service_requests'&&state.serviceRequestsSelectError)return {data:null,error:state.serviceRequestsSelectError};
    if(this.operation==='select'&&this.table==='provider_applications'&&state.delayProviderApplicationsSelect)await state.delayProviderApplicationsSelect;
    if(this.operation==='select'&&this.table==='provider_applications'&&window.providerApplicationsInitiallyUnavailable){window.providerApplicationsInitiallyUnavailable=false;return {data:null,error:{code:'PGRST000',message:'temporary failure'}};}
    if(this.operation==='select'&&this.table==='provider_applications'&&state.providerApplicationsSelectError)return {data:null,error:state.providerApplicationsSelectError};
    if(this.operation==='insert'&&this.table==='provider_applications'&&state.delayProviderApplicationInsert)await state.delayProviderApplicationInsert;
    if(this.operation==='insert'&&this.table==='service_requests'&&state.delayServiceRequestInsert)await state.delayServiceRequestInsert;
    if(this.operation==='insert'&&this.table==='service_requests'&&state.serviceRequestInsertError)return {data:null,error:state.serviceRequestInsertError};
    if(this.operation==='insert'&&this.table==='service_messages'&&state.delayServiceMessageInsert)await state.delayServiceMessageInsert;
    if(this.operation==='insert'&&this.table==='service_messages'&&state.serviceMessageInsertError)return {data:null,error:state.serviceMessageInsertError};
    if(this.operation==='insert'&&this.table==='service_quotes'&&state.delayServiceQuoteInsert)await state.delayServiceQuoteInsert;
    if(this.operation==='insert'&&this.table==='service_quote_decisions'&&state.delayServiceQuoteDecisionInsert)await state.delayServiceQuoteDecisionInsert;
    if(this.operation==='upsert'&&this.table==='provider_service_areas'&&state.delayProviderServiceAreaUpsert)await state.delayProviderServiceAreaUpsert;
    if(this.operation==='upsert'&&this.table==='provider_service_areas'&&state.providerServiceAreaUpsertError)return {data:null,error:state.providerServiceAreaUpsertError};
    if(this.operation==='insert'){
      if(this.table==='provider_applications'&&state.applications.some(application=>application.user_id===this.payload.user_id&&application.profession===this.payload.profession))return {data:null,error:{code:'23505',message:'duplicate key value violates unique constraint'}};
      if(this.table==='provider_applications'&&state.ambiguousProviderApplicationInsert){state.ambiguousProviderApplicationInsert=false;state.applications.push({id:'application-ambiguous',created_at:new Date().toISOString(),status:'pendente',...this.payload});return {data:null,error:{code:'request_timeout',message:'timeout after commit'}};}
      const item={id:'request-'+Date.now(),created_at:new Date().toISOString(),status:'aberto',...this.payload};
      if(this.table==='service_requests')state.requests.push(item);
      if(this.table==='service_messages')state.messages.push(item);
      if(this.table==='service_quotes')state.quotes.push({...item,status:'proposta'});
      if(this.table==='service_quote_decisions')state.decisions.push(item);
      if(this.table==='provider_applications')state.applications.push({...item,status:'pendente'});
      return {data:null,error:null};
    }
    let data=({profiles:[{id:account.id,role:state.role,full_name:'Pessoa de teste',is_available:true}],professions:[{id:1,name:'Eletricista'},{id:2,name:'Pintor'}],provider_applications:state.applications,service_requests:state.requests,provider_service_areas:[],service_messages:state.messages,service_quotes:state.quotes,service_quote_decisions:state.decisions,service_contracts:state.contracts,service_contract_decisions:state.contractDecisions,service_execution_events:state.executionEvents,provider_arrival_estimates:state.arrivalEstimates,service_completion_adjustments:state.completionAdjustments,service_progress_updates:state.progressUpdates,service_schedule_changes:state.scheduleChanges,service_ratings:state.ratings,service_cancellations:state.cancellations,service_extras:state.extras,service_disputes:state.disputes,service_inspections:state.inspections})[this.table]||[];
    if(this.table==='profiles'&&window.missingProfile)data=[];
    for(const [key,value] of this.filters)data=data.filter(r=>Array.isArray(value)?value.includes(r[key]):r[key]===value);
    if(this.rangeBounds)data=data.slice(this.rangeBounds[0],this.rangeBounds[1]+1);
    return {data:this.single?(data[0]||null):data,error:null};
  }
}
export function createClient(){return {
  from:table=>new Query(table),
  rpc:async(name,args)=>{
    state.calls.push({rpc:name,args});
    if(name==='mark_conversation_read'&&state.delayMarkConversationRead)await state.delayMarkConversationRead;
    if(name==='mark_conversation_read'&&state.markConversationReadError)return {data:null,error:state.markConversationReadError};
    if(name==='set_provider_availability'&&state.delaySetProviderAvailability)await state.delaySetProviderAvailability;
    if(name==='accept_request'&&state.delayAcceptRequest)await state.delayAcceptRequest;
    if(name==='decline_request'&&state.delayDeclineRequest)await state.delayDeclineRequest;
    if(name==='start_service'&&state.delayStartService)await state.delayStartService;
    if(name==='request_service_completion'&&state.delayRequestServiceCompletion)await state.delayRequestServiceCompletion;
    if(name==='confirm_service_completion'&&state.delayConfirmServiceCompletion)await state.delayConfirmServiceCompletion;
    if(name==='rate_completed_service'&&state.delayRateCompletedService)await state.delayRateCompletedService;
    if(name==='request_completion_adjustment'&&state.delayRequestCompletionAdjustment)await state.delayRequestCompletionAdjustment;
    if(name==='respond_completion_adjustment'&&state.delayRespondCompletionAdjustment)await state.delayRespondCompletionAdjustment;
    if(name==='add_service_progress_update'&&state.delayServiceProgressUpdate)await state.delayServiceProgressUpdate;
    if(name==='mark_provider_arrival'&&state.delayMarkProviderArrival)await state.delayMarkProviderArrival;
    if(name==='confirm_provider_arrival'&&state.delayConfirmProviderArrival)await state.delayConfirmProviderArrival;
    if(name==='propose_service_reschedule'&&state.delayProposeServiceReschedule)await state.delayProposeServiceReschedule;
    if(name==='decide_service_reschedule'&&state.delayDecideServiceReschedule)await state.delayDecideServiceReschedule;
    if(name==='cancel_service_reschedule'&&state.delayCancelServiceReschedule)await state.delayCancelServiceReschedule;
    if(name==='set_provider_eta'&&state.delaySetProviderEta)await state.delaySetProviderEta;
    if(name==='propose_service_extra'&&state.delayProposeServiceExtra)await state.delayProposeServiceExtra;
    if(name==='propose_service_extra'&&state.proposeServiceExtraError)return {data:null,error:state.proposeServiceExtraError};
    if(name==='decide_service_extra'&&state.delayDecideServiceExtra)await state.delayDecideServiceExtra;
    if(name==='open_service_dispute'&&state.delayOpenServiceDispute)await state.delayOpenServiceDispute;
    if(name==='open_service_dispute'&&state.openServiceDisputeError)return {data:null,error:state.openServiceDisputeError};
    if(name==='respond_service_dispute'&&state.delayRespondServiceDispute)await state.delayRespondServiceDispute;
    if(name==='respond_service_dispute'&&state.respondServiceDisputeError)return {data:null,error:state.respondServiceDisputeError};
    if(name==='propose_service_inspection'&&state.delayProposeServiceInspection)await state.delayProposeServiceInspection;
    if(name==='propose_service_inspection'&&state.proposeServiceInspectionError)return {data:null,error:state.proposeServiceInspectionError};
    if(name==='decide_service_inspection'&&state.delayDecideServiceInspection)await state.delayDecideServiceInspection;
    if(name==='set_open_request_profession'&&state.delaySetOpenRequestProfession)await state.delaySetOpenRequestProfession;
    if(name==='set_open_request_description'&&state.delaySetOpenRequestDescription)await state.delaySetOpenRequestDescription;
    if(name==='set_open_request_location'&&state.delaySetOpenRequestLocation)await state.delaySetOpenRequestLocation;
    if(name==='restore_request_interest'&&state.delayRestoreRequestInterest)await state.delayRestoreRequestInterest;
    if(name==='cancel_service_before_start'&&state.delayCancellation)await state.delayCancellation;
    if(name==='propose_service_contract'&&state.delayContractProposal)await state.delayContractProposal;
    if(name==='propose_service_contract'&&state.contractProposalError)return {data:null,error:state.contractProposalError};
    if(name==='decide_service_contract'&&state.delayContractDecision)await state.delayContractDecision;
    if(name==='decide_service_contract'&&state.contractDecisionError)return {data:null,error:state.contractDecisionError};
    if(name==='unread_service_message_counts') {
      const rows=state.requests.map(request=>({request_id:request.id,unread_count:state.messages.filter(m=>m.request_id===request.id&&m.sender_id!==account.id&&new Date(m.created_at)>new Date(state.messageReads.find(x=>x.request_id===request.id&&x.user_id===account.id)?.read_through||0)).length})).filter(x=>x.unread_count);
      return {data:rows,error:null};
    }
    if(name==='mark_conversation_read') {
      const item=state.messageReads.find(x=>x.request_id===args.p_request_id&&x.user_id===account.id),read_through=new Date().toISOString();
      if(item)item.read_through=read_through;else state.messageReads.push({request_id:args.p_request_id,user_id:account.id,read_through});
      return {data:true,error:null};
    }
    if(name==='propose_service_contract') {
      const r=state.requests.find(r=>r.id===args.p_request_id),decision=state.decisions.find(d=>d.request_id===r.id&&d.decision==='aceita'),q=state.quotes.find(q=>q.id===decision.quote_id);
      const version=state.contracts.filter(c=>c.request_id===r.id).length+1,id='contract-'+version;
      state.contracts.push({id,request_id:r.id,quote_id:q.id,client_id:r.client_id,provider_id:r.provider_id,version,content_hash:String(version).repeat(64),created_at:new Date().toISOString(),document:{version,scope:q.description,amount_cents:q.amount_cents,client:{id:r.client_id,name:'Cliente de teste'},provider:{id:r.provider_id,name:'Prestador de teste'},starts_at:args.p_starts_at,ends_at:args.p_ends_at,responsibilities:args.p_responsibilities,stages:args.p_stages}});
      return {data:id,error:null};
    }
    if(name==='decide_service_contract') {
      if(!state.contractDecisions.some(d=>d.contract_id===args.p_contract_id&&d.actor_id===account.id))state.contractDecisions.push({contract_id:args.p_contract_id,actor_id:account.id,decision:args.p_decision,content_hash:args.p_content_hash,created_at:new Date().toISOString()});
      return {data:true,error:null};
    }
    const request=state.requests.find(r=>r.id===args?.p_request_id);
    if(name==='propose_service_reschedule'){
      const id='schedule-'+Date.now();state.scheduleChanges.push({id,request_id:request.id,provider_id:request.provider_id,proposed_by:account.id,proposed_for:args.p_proposed_for,reason:args.p_reason,status:'pendente',created_at:new Date().toISOString(),decided_at:null});return {data:id,error:null};
    }
    if(name==='decide_service_reschedule'){
      const change=state.scheduleChanges.find(x=>x.id===args.p_change_id),target=state.requests.find(x=>x.id===change.request_id);change.status=args.p_decision;change.decided_by=account.id;change.decided_at=new Date().toISOString();if(args.p_decision==='aceito')target.scheduled_for=change.proposed_for;return {data:true,error:null};
    }
    if(name==='cancel_service_reschedule'){
      const change=state.scheduleChanges.find(x=>x.id===args.p_change_id);change.status='cancelado';change.decided_by=account.id;change.decided_at=new Date().toISOString();return {data:true,error:null};
    }
    if(name==='propose_service_extra'){
      const id='extra-'+Date.now();state.extras.push({id,request_id:request.id,provider_id:account.id,description:args.p_description,amount_cents:args.p_amount_cents,status:'proposto',decided_by:null,created_at:new Date().toISOString(),decided_at:null});return {data:id,error:null};
    }
    if(name==='decide_service_extra'){
      const extra=state.extras.find(x=>x.id===args.p_extra_id);extra.status=args.p_decision;extra.decided_by=account.id;extra.decided_at=new Date().toISOString();return {data:true,error:null};
    }
    if(name==='open_service_dispute'){
      const id='dispute-'+Date.now();state.disputes.push({id,request_id:request.id,opened_by:account.id,category:args.p_category,description:args.p_description,status:'aberta',response_by:null,response_body:null,created_at:new Date().toISOString(),responded_at:null});return {data:id,error:null};
    }
    if(name==='respond_service_dispute'){
      const dispute=state.disputes.find(x=>x.id===args.p_dispute_id);dispute.status='respondida';dispute.response_by=account.id;dispute.response_body=args.p_response;dispute.responded_at=new Date().toISOString();return {data:true,error:null};
    }
    if(name==='propose_service_inspection'){
      const id='inspection-'+Date.now();state.inspections.push({id,request_id:request.id,provider_id:account.id,purpose:args.p_purpose,scheduled_for:args.p_scheduled_for,fee_cents:args.p_fee_cents,status:'proposta',decided_by:null,created_at:new Date().toISOString(),decided_at:null});return {data:id,error:null};
    }
    if(name==='decide_service_inspection'){
      const inspection=state.inspections.find(x=>x.id===args.p_inspection_id);inspection.status=args.p_decision;inspection.decided_by=account.id;inspection.decided_at=new Date().toISOString();return {data:true,error:null};
    }
    if(name==='cancel_service_before_start'){
      request.status='cancelado';let replacement=null;
      if(state.role==='prestador'){
        replacement='replacement-'+Date.now();state.requests.push({...request,id:replacement,status:'aberto',provider_id:null,replaces_request_id:request.id,created_at:new Date().toISOString()});
      }
      if(!state.cancellations.some(c=>c.request_id===request.id))state.cancellations.push({request_id:request.id,actor_id:account.id,actor_role:state.role,reason:args.p_reason,outcome:replacement?'reencaminhado_prestador':'cancelado_cliente',replacement_request_id:replacement,fee_status:'nao_avaliada'});
      return {data:replacement,error:null};
    }
    if(name==='mark_provider_arrival'){
      if(!state.executionEvents.some(e=>e.request_id===request.id&&e.event_type===args.p_event))state.executionEvents.push({request_id:request.id,actor_id:account.id,event_type:args.p_event,created_at:new Date().toISOString()});return {data:true,error:null};
    }
    if(name==='set_provider_eta'){
      const estimated_arrival_at=new Date(Date.now()+args.p_minutes*60000).toISOString(),item=state.arrivalEstimates.find(x=>x.request_id===request.id);
      if(item){item.estimated_arrival_at=estimated_arrival_at;item.updated_at=new Date().toISOString();}else state.arrivalEstimates.push({request_id:request.id,provider_id:account.id,estimated_arrival_at,updated_at:new Date().toISOString()});
      return {data:estimated_arrival_at,error:null};
    }
    if(name==='confirm_provider_arrival'){
      if(!state.executionEvents.some(e=>e.request_id===request.id&&e.event_type==='chegada_confirmada_cliente'))state.executionEvents.push({request_id:request.id,actor_id:account.id,event_type:'chegada_confirmada_cliente',created_at:new Date().toISOString()});return {data:true,error:null};
    }
    if(name==='request_completion_adjustment'){
      const id='adjustment-'+Date.now();state.completionAdjustments.push({id,request_id:request.id,client_id:account.id,provider_id:request.provider_id,description:args.p_description,status:'pendente',provider_response:null,created_at:new Date().toISOString(),responded_at:null});return {data:id,error:null};
    }
    if(name==='respond_completion_adjustment'){
      const adjustment=state.completionAdjustments.find(x=>x.request_id===request.id);adjustment.status='respondido';adjustment.provider_response=args.p_response;adjustment.responded_at=new Date().toISOString();return {data:true,error:null};
    }
    if(name==='add_service_progress_update'){
      const id='progress-'+Date.now();state.progressUpdates.push({id,request_id:request.id,provider_id:account.id,progress_percent:args.p_progress_percent,note:args.p_note,created_at:new Date().toISOString()});return {data:id,error:null};
    }
    if(name==='start_service'){request.status='em_andamento';if(!state.executionEvents.some(e=>e.request_id===request.id&&e.event_type==='iniciado'))state.executionEvents.push({request_id:request.id,actor_id:account.id,event_type:'iniciado',created_at:new Date().toISOString()});return {data:true,error:null};}
    if(name==='request_service_completion'){if(!state.executionEvents.some(e=>e.request_id===request.id&&e.event_type==='conclusao_solicitada'))state.executionEvents.push({request_id:request.id,actor_id:account.id,event_type:'conclusao_solicitada',created_at:new Date().toISOString()});return {data:true,error:null};}
    if(name==='confirm_service_completion'){request.status='concluido';if(!state.executionEvents.some(e=>e.request_id===request.id&&e.event_type==='conclusao_confirmada'))state.executionEvents.push({request_id:request.id,actor_id:account.id,event_type:'conclusao_confirmada',created_at:new Date().toISOString()});return {data:true,error:null};}
    if(name==='rate_completed_service'){const id='rating-'+Date.now();state.ratings.push({id,request_id:request.id,reviewer_id:account.id,reviewee_id:request.provider_id===account.id?request.client_id:request.provider_id,score:args.p_score,comment:args.p_comment,created_at:new Date().toISOString()});return {data:id,error:null};}
    if(name==='decline_request'){if(!state.declinedRequests.includes(args.p_request_id))state.declinedRequests.push(args.p_request_id);return {data:true,error:null};}
    if(name==='accept_request'){if(state.acceptRequestResult)state.acceptedOpportunity=true;return {data:!!state.acceptRequestResult,error:null};}
    if(name==='restore_request_interest'){const index=state.declinedRequests.indexOf(args.p_request_id);if(index<0)return {data:false,error:null};state.declinedRequests.splice(index,1);return {data:true,error:null};}
    if(name==='set_request_urgency'){if(state.delaySetRequestUrgency)await state.delaySetRequestUrgency;request.is_urgent=args.p_urgent;return {data:true,error:null};}
    if(name==='set_open_request_schedule'){if(state.delaySetOpenRequestSchedule)await state.delaySetOpenRequestSchedule;request.scheduled_for=args.p_scheduled_for;return {data:true,error:null};}
    if(name==='set_open_request_description'){request.description=args.p_description;return {data:true,error:null};}
    if(name==='set_open_request_location'){request.city=args.p_city;request.state=args.p_state;request.latitude=null;request.longitude=null;return {data:true,error:null};}
    if(name==='set_open_request_profession'){request.profession=args.p_profession;return {data:true,error:null};}
    const opportunity={request_id:'open-request',requested_profession:'Eletricista',requested_at:new Date().toISOString(),city:'Manaus',state:'AM',is_urgent:true,scheduled_for:'2026-10-21T14:00:00.000Z'};
    return {data:['available_requests','available_request_context'].includes(name)?(state.declinedRequests.includes('open-request')||state.acceptedOpportunity?[]:[opportunity]):name==='declined_requests'?(state.declinedRequests.includes('open-request')?[{...opportunity,declined_at:new Date().toISOString()}]:[]):true,error:null};
  },
  auth:{
    onAuthStateChange:fn=>{listener=fn;return {data:{subscription:{unsubscribe(){}}}};},
    getUser:()=>{const url=new URL(location.href),recoveryUrl=new URLSearchParams(location.hash.slice(1)).get('type')==='recovery',recoveryErrors={'otp-expired':'otp_expired','flow-expired':'flow_state_expired','flow-missing':'flow_state_not_found','bad-verifier':'bad_code_verifier'},recoveryError=recoveryErrors[url.searchParams.get('callback')],sessionErrors={expired:'session_expired',missing:'session_not_found','refresh-missing':'refresh_token_not_found','refresh-used':'refresh_token_already_used','bad-jwt':'bad_jwt'},sessionError=sessionErrors[url.searchParams.get('session')];if(recoveryUrl&&url.searchParams.get('callback')==='test')return response({user:account});if(recoveryUrl&&recoveryError)return Promise.resolve({data:{},error:{code:recoveryError}});if(recoveryUrl&&!state.user)return Promise.resolve({data:{},error:{name:'AuthSessionMissingError'}});if(sessionError)return Promise.resolve({data:{},error:{code:sessionError}});return response({user:state.user});},
    signInWithPassword:async values=>{state.calls.push({auth:'login',values});if(state.delaySignInWithPassword)await state.delaySignInWithPassword;if(values.password==='wrongpass')return {error:{code:'invalid_credentials'},data:{}};if(values.password==='invalid-login-data')return {error:{code:'validation_failed'},data:{}};if(values.password==='captcha-failed-login')return {error:{code:'captcha_failed'},data:{}};if(values.password==='missing-user-pass')return {error:{code:'user_not_found'},data:{}};if(values.password==='unconfirmedpass')return {error:{code:'email_not_confirmed'},data:{}};if(values.password==='weak-login-password')return {error:{code:'weak_password'},data:{}};if(values.password==='rate-limited-login')return {error:{code:'over_request_rate_limit'},data:{}};if(values.password==='timeout-login')return {error:{code:'request_timeout'},data:{}};if(values.password==='hook-timeout-login')return {error:{code:'hook_timeout'},data:{}};if(values.password==='hook-retry-timeout-login')return {error:{code:'hook_timeout_after_retry'},data:{}};if(values.password==='conflict-login')return {error:{code:'conflict'},data:{}};if(values.password==='unexpected-login-failure')return {error:{code:'unexpected_failure'},data:{}};if(values.password==='temporarily-blocked')return {error:{code:'user_banned'},data:{}};state.user=account;return {data:{user:account},error:null};},
    signUp:async values=>{state.calls.push({auth:'signup',values});if(state.delaySignUp)await state.delaySignUp;if(values.password==='invalid-signup-data')return {data:{},error:{code:'validation_failed'}};if(values.password==='captcha-failed-signup')return {data:{},error:{code:'captcha_failed'}};if(values.password==='weak-password123')return {data:{},error:{code:'weak_password'}};if(values.password==='weak-characters123')return {data:{},error:{name:'AuthWeakPasswordError',code:'weak_password',reasons:['characters']}};if(values.password==='invalid-email123')return {data:{},error:{code:'email_address_invalid'}};if(values.password==='blocked-delivery-signup')return {data:{},error:{code:'email_address_not_authorized'}};if(values.password==='email-rate-limited')return {data:{},error:{code:'over_email_send_rate_limit'}};if(values.password==='existing-user123')return {data:{},error:{code:'user_already_exists'}};if(values.password==='existing-email123')return {data:{},error:{code:'email_exists'}};if(values.password==='disabled-signup123')return {data:{},error:{code:'signup_disabled'}};if(values.password==='disabled-email123')return {data:{},error:{code:'email_provider_disabled'}};if(values.password==='rate-limited-signup')return {data:{},error:{code:'over_request_rate_limit'}};return response({user:account,session:null});},
    resend:async values=>{state.calls.push({auth:'resend',values});if(state.delayResendConfirmation)await state.delayResendConfirmation;const hookErrors={'hook-timeout-confirmation@example.invalid':'hook_timeout','hook-retry-timeout-confirmation@example.invalid':'hook_timeout_after_retry','hook-oversize-confirmation@example.invalid':'hook_payload_over_size_limit','hook-content-type-confirmation@example.invalid':'hook_payload_invalid_content_type'};if(hookErrors[values.email])return Promise.resolve({data:{},error:{code:hookErrors[values.email]}});if(values.email==='captcha-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'captcha_failed'}});if(values.email==='banned-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'user_banned'}});if(values.email==='missing-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'user_not_found'}});if(values.email==='bad-json-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'bad_json'}});if(values.email==='validation-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'validation_failed'}});if(values.email==='conflict-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'conflict'}});if(values.email==='timeout-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'request_timeout'}});if(values.email==='degraded-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'unexpected_failure'}});if(values.email==='request-limited-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'over_request_rate_limit'}});if(values.email==='limited-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'over_email_send_rate_limit'}});if(values.email==='invalid-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'email_address_invalid'}});if(values.email==='unauthorized-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'email_address_not_authorized'}});if(values.email==='disabled-confirmation@example.invalid')return Promise.resolve({data:{},error:{code:'email_provider_disabled'}});return response({});},
    resetPasswordForEmail:async(email,options)=>{state.calls.push({auth:'reset',email,options});if(state.delayResetPasswordForEmail)await state.delayResetPasswordForEmail;const hookPayloadErrors={'hook-oversize-reset@example.invalid':'hook_payload_over_size_limit','hook-content-type-reset@example.invalid':'hook_payload_invalid_content_type'};if(hookPayloadErrors[email])return Promise.resolve({data:{},error:{code:hookPayloadErrors[email]}});if(email==='bad-json-reset@example.invalid')return Promise.resolve({data:{},error:{code:'bad_json'}});if(email==='conflict-reset@example.invalid')return Promise.resolve({data:{},error:{code:'conflict'}});if(email==='degraded-reset@example.invalid')return Promise.resolve({data:{},error:{code:'unexpected_failure'}});if(email==='timeout-reset@example.invalid')return Promise.resolve({data:{},error:{code:'request_timeout'}});if(email==='hook-timeout-reset@example.invalid')return Promise.resolve({data:{},error:{code:'hook_timeout'}});if(email==='hook-retry-timeout-reset@example.invalid')return Promise.resolve({data:{},error:{code:'hook_timeout_after_retry'}});if(email==='missing-reset@example.invalid')return Promise.resolve({data:{},error:{code:'user_not_found'}});if(email==='banned-reset@example.invalid')return Promise.resolve({data:{},error:{code:'user_banned'}});if(email==='invalid-reset-data@example.invalid')return Promise.resolve({data:{},error:{code:'validation_failed'}});if(email==='captcha-failed@example.invalid')return Promise.resolve({data:{},error:{code:'captcha_failed'}});if(email==='invalid-address@example.invalid')return Promise.resolve({data:{},error:{code:'email_address_invalid'}});if(email==='unauthorized-delivery@example.invalid')return Promise.resolve({data:{},error:{code:'email_address_not_authorized'}});if(email==='disabled-reset@example.invalid')return Promise.resolve({data:{},error:{code:'email_provider_disabled'}});if(email==='email-rate-limited@example.invalid')return Promise.resolve({data:{},error:{code:'over_email_send_rate_limit'}});if(email==='rate-limited@example.invalid')return Promise.resolve({data:{},error:{code:'over_request_rate_limit'}});return response({});},
    updateUser:async values=>{state.calls.push({auth:'update',values});if(state.delayUpdateUser)await state.delayUpdateUser;const sessionErrors={'expired-update-pass':'session_expired','missing-update-pass':'session_not_found','refresh-missing-pass':'refresh_token_not_found','refresh-used-pass':'refresh_token_already_used','bad-jwt-update-pass':'bad_jwt'},sessionError=sessionErrors[values.password];if(sessionError)return {data:{},error:{code:sessionError}};if(values.password==='weak-password123')return {data:{},error:{code:'weak_password'}};if(values.password==='weak-length123')return {data:{},error:{name:'AuthWeakPasswordError',code:'weak_password',reasons:['length']}};if(values.password==='same-password123')return {data:{},error:{code:'same_password'}};if(values.password==='rejected-password123')return {data:{},error:{name:'AuthWeakPasswordError',code:'weak_password',reasons:['pwned']}};if(values.password==='rate-limited-update')return {data:{},error:{code:'over_request_rate_limit'}};const reauthenticationErrors={'reauth-captcha-failed-pass':'captcha_failed','reauth-user-missing-pass':'user_not_found','reauth-session-expired-pass':'session_expired','reauth-no-authorization-pass':'no_authorization','reauth-banned-pass':'user_banned','reauth-otp-disabled-pass':'otp_disabled','reauth-validation-pass':'validation_failed','reauth-bad-json-pass':'bad_json','reauth-hook-oversize-pass':'hook_payload_over_size_limit','reauth-hook-content-type-pass':'hook_payload_invalid_content_type','reauth-hook-timeout-pass':'hook_timeout','reauth-hook-retry-timeout-pass':'hook_timeout_after_retry','reauth-conflict-pass':'conflict','reauth-degraded-pass':'unexpected_failure','reauth-timeout-pass':'request_timeout','reauth-email-limited-pass':'over_email_send_rate_limit','reauth-email-disabled-pass':'email_provider_disabled','reauth-email-unauthorized-pass':'email_address_not_authorized','reauth-request-limited-pass':'over_request_rate_limit'};if(reauthenticationErrors[values.password]&&!values.nonce){state.reauthenticationError=reauthenticationErrors[values.password];return {data:{},error:{code:'reauthentication_needed'}};}if(values.password==='reauth-required-pass'&&!values.nonce)return {data:{},error:{code:'reauthentication_needed'}};const expiredReauthenticationErrors={'expired-captcha':'captcha_failed','expired-user':'user_not_found','expired-session':'session_expired','expired-noauth':'no_authorization','expired-limited':'over_email_send_rate_limit','expired-disabled':'email_provider_disabled','expired-unauth':'email_address_not_authorized','expired-requests':'over_request_rate_limit'};if(values.password==='reauth-required-pass'&&expiredReauthenticationErrors[values.nonce]){state.reauthenticationError=expiredReauthenticationErrors[values.nonce];return {data:{},error:{code:'otp_expired'}};}if(values.password==='reauth-required-pass'&&values.nonce==='expired')return {data:{},error:{code:'otp_expired'}};if(values.password==='reauth-required-pass'&&values.nonce!=='123456')return {data:{},error:{code:'reauthentication_not_valid'}};return {data:{user:account},error:null};},
    reauthenticate:async()=>{state.calls.push({auth:'reauthenticate'});if(state.delayReauthenticate)await state.delayReauthenticate;if(state.reauthenticationError)return {data:{},error:{code:state.reauthenticationError}};return response({});},
    signOut:async options=>{state.calls.push({auth:'signout',options});if(state.delaySignOut)await state.delaySignOut;if(state.signOutError)return {data:{},error:state.signOutError};state.user=null;listener('SIGNED_OUT',null);return response({});}
  }
};}
