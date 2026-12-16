--- 
title: rules
hide_title: false
hide_table_of_contents: false
keywords:
  - rules
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the rules resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>rules</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="rules" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.rules" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_gateway_security_policies_rules_get"
    values={[
        { label: 'projects_locations_gateway_security_policies_rules_get', value: 'projects_locations_gateway_security_policies_rules_get' },
        { label: 'projects_locations_gateway_security_policies_rules_list', value: 'projects_locations_gateway_security_policies_rules_list' }
    ]}
>
<TabItem value="projects_locations_gateway_security_policies_rules_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Name of the resource. ame is the full resource name so projects/&#123;project&#125;/locations/&#123;location&#125;/gatewaySecurityPolicies/&#123;gateway_security_policy&#125;/rules/&#123;rule&#125; rule should match the pattern: (^&#91;a-z&#93;([a-z0-9-]&#123;0,61&#125;[a-z0-9])?$).</td>
</tr>
<tr>
    <td><CopyableCode code="applicationMatcher" /></td>
    <td><code>string</code></td>
    <td>Optional. CEL expression for matching on L7/application level criteria.</td>
</tr>
<tr>
    <td><CopyableCode code="basicProfile" /></td>
    <td><code>string</code></td>
    <td>Required. Profile which tells what the primitive action should be. (BASIC_PROFILE_UNSPECIFIED, ALLOW, DENY)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the rule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="enabled" /></td>
    <td><code>boolean</code></td>
    <td>Required. Whether the rule is enforced.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. Priority of the rule. Lower number corresponds to higher precedence.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionMatcher" /></td>
    <td><code>string</code></td>
    <td>Required. CEL expression for matching on session criteria.</td>
</tr>
<tr>
    <td><CopyableCode code="tlsInspectionEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag to enable TLS inspection of traffic matching on , can only be true if the parent GatewaySecurityPolicy references a TLSInspectionConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the rule was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_gateway_security_policies_rules_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Name of the resource. ame is the full resource name so projects/&#123;project&#125;/locations/&#123;location&#125;/gatewaySecurityPolicies/&#123;gateway_security_policy&#125;/rules/&#123;rule&#125; rule should match the pattern: (^&#91;a-z&#93;([a-z0-9-]&#123;0,61&#125;[a-z0-9])?$).</td>
</tr>
<tr>
    <td><CopyableCode code="applicationMatcher" /></td>
    <td><code>string</code></td>
    <td>Optional. CEL expression for matching on L7/application level criteria.</td>
</tr>
<tr>
    <td><CopyableCode code="basicProfile" /></td>
    <td><code>string</code></td>
    <td>Required. Profile which tells what the primitive action should be. (BASIC_PROFILE_UNSPECIFIED, ALLOW, DENY)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the rule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="enabled" /></td>
    <td><code>boolean</code></td>
    <td>Required. Whether the rule is enforced.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. Priority of the rule. Lower number corresponds to higher precedence.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionMatcher" /></td>
    <td><code>string</code></td>
    <td>Required. CEL expression for matching on session criteria.</td>
</tr>
<tr>
    <td><CopyableCode code="tlsInspectionEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag to enable TLS inspection of traffic matching on , can only be true if the parent GatewaySecurityPolicy references a TLSInspectionConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the rule was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#projects_locations_gateway_security_policies_rules_get"><CopyableCode code="projects_locations_gateway_security_policies_rules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-gateway_security_policies_id"><code>gateway_security_policies_id</code></a>, <a href="#parameter-rules_id"><code>rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single GatewaySecurityPolicyRule.</td>
</tr>
<tr>
    <td><a href="#projects_locations_gateway_security_policies_rules_list"><CopyableCode code="projects_locations_gateway_security_policies_rules_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-gateway_security_policies_id"><code>gateway_security_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists GatewaySecurityPolicyRules in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_gateway_security_policies_rules_create"><CopyableCode code="projects_locations_gateway_security_policies_rules_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-gateway_security_policies_id"><code>gateway_security_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-gateway_security_policy_rule_id"><code>gateway_security_policy_rule_id</code></a></td>
    <td>Creates a new GatewaySecurityPolicy in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_gateway_security_policies_rules_patch"><CopyableCode code="projects_locations_gateway_security_policies_rules_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-gateway_security_policies_id"><code>gateway_security_policies_id</code></a>, <a href="#parameter-rules_id"><code>rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single GatewaySecurityPolicyRule.</td>
</tr>
<tr>
    <td><a href="#projects_locations_gateway_security_policies_rules_delete"><CopyableCode code="projects_locations_gateway_security_policies_rules_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-gateway_security_policies_id"><code>gateway_security_policies_id</code></a>, <a href="#parameter-rules_id"><code>rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single GatewaySecurityPolicyRule.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-gateway_security_policies_id">
    <td><CopyableCode code="gateway_security_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: gatewaySecurityPoliciesId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-rules_id">
    <td><CopyableCode code="rules_id" /></td>
    <td><code>string</code></td>
    <td> (wire: rulesId)</td>
</tr>
<tr id="parameter-gateway_security_policy_rule_id">
    <td><CopyableCode code="gateway_security_policy_rule_id" /></td>
    <td><code>string</code></td>
    <td> (wire: gatewaySecurityPolicyRuleId)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_gateway_security_policies_rules_get"
    values={[
        { label: 'projects_locations_gateway_security_policies_rules_get', value: 'projects_locations_gateway_security_policies_rules_get' },
        { label: 'projects_locations_gateway_security_policies_rules_list', value: 'projects_locations_gateway_security_policies_rules_list' }
    ]}
>
<TabItem value="projects_locations_gateway_security_policies_rules_get">

Gets details of a single GatewaySecurityPolicyRule.

```sql
SELECT
name,
applicationMatcher,
basicProfile,
createTime,
description,
enabled,
priority,
sessionMatcher,
tlsInspectionEnabled,
updateTime
FROM google.networksecurity.rules
WHERE locations_id = '{{ locations_id }}' -- required
AND gateway_security_policies_id = '{{ gateway_security_policies_id }}' -- required
AND rules_id = '{{ rules_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_gateway_security_policies_rules_list">

Lists GatewaySecurityPolicyRules in a given project and location.

```sql
SELECT
name,
applicationMatcher,
basicProfile,
createTime,
description,
enabled,
priority,
sessionMatcher,
tlsInspectionEnabled,
updateTime
FROM google.networksecurity.rules
WHERE locations_id = '{{ locations_id }}' -- required
AND gateway_security_policies_id = '{{ gateway_security_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_gateway_security_policies_rules_create"
    values={[
        { label: 'projects_locations_gateway_security_policies_rules_create', value: 'projects_locations_gateway_security_policies_rules_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_gateway_security_policies_rules_create">

Creates a new GatewaySecurityPolicy in a given project and location.

```sql
INSERT INTO google.networksecurity.rules (
data__applicationMatcher,
data__basicProfile,
data__description,
data__enabled,
data__name,
data__priority,
data__sessionMatcher,
data__tlsInspectionEnabled,
locations_id,
gateway_security_policies_id,
projectsId,
gateway_security_policy_rule_id
)
SELECT 
'{{ applicationMatcher }}',
'{{ basicProfile }}',
'{{ description }}',
{{ enabled }},
'{{ name }}',
{{ priority }},
'{{ sessionMatcher }}',
{{ tlsInspectionEnabled }},
'{{ locations_id }}',
'{{ gateway_security_policies_id }}',
'{{ projectsId }}',
'{{ gateway_security_policy_rule_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: rules
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the rules resource.
    - name: gateway_security_policies_id
      value: "{{ gateway_security_policies_id }}"
      description: Required parameter for the rules resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the rules resource.
    - name: applicationMatcher
      value: "{{ applicationMatcher }}"
      description: |
        Optional. CEL expression for matching on L7/application level criteria.
    - name: basicProfile
      value: "{{ basicProfile }}"
      description: |
        Required. Profile which tells what the primitive action should be.
      valid_values: ['BASIC_PROFILE_UNSPECIFIED', 'ALLOW', 'DENY']
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Free-text description of the resource.
    - name: enabled
      value: {{ enabled }}
      description: |
        Required. Whether the rule is enforced.
    - name: name
      value: "{{ name }}"
      description: |
        Required. Immutable. Name of the resource. ame is the full resource name so projects/{project}/locations/{location}/gatewaySecurityPolicies/{gateway_security_policy}/rules/{rule} rule should match the pattern: (^&#91;a-z&#93;([a-z0-9-]{0,61}[a-z0-9])?$).
    - name: priority
      value: {{ priority }}
      description: |
        Required. Priority of the rule. Lower number corresponds to higher precedence.
    - name: sessionMatcher
      value: "{{ sessionMatcher }}"
      description: |
        Required. CEL expression for matching on session criteria.
    - name: tlsInspectionEnabled
      value: {{ tlsInspectionEnabled }}
      description: |
        Optional. Flag to enable TLS inspection of traffic matching on , can only be true if the parent GatewaySecurityPolicy references a TLSInspectionConfig.
    - name: gateway_security_policy_rule_id
      value: "{{ gateway_security_policy_rule_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_gateway_security_policies_rules_patch"
    values={[
        { label: 'projects_locations_gateway_security_policies_rules_patch', value: 'projects_locations_gateway_security_policies_rules_patch' }
    ]}
>
<TabItem value="projects_locations_gateway_security_policies_rules_patch">

Updates the parameters of a single GatewaySecurityPolicyRule.

```sql
UPDATE google.networksecurity.rules
SET 
data__applicationMatcher = '{{ applicationMatcher }}',
data__basicProfile = '{{ basicProfile }}',
data__description = '{{ description }}',
data__enabled = {{ enabled }},
data__name = '{{ name }}',
data__priority = {{ priority }},
data__sessionMatcher = '{{ sessionMatcher }}',
data__tlsInspectionEnabled = {{ tlsInspectionEnabled }}
WHERE 
locations_id = '{{ locations_id }}' --required
AND gateway_security_policies_id = '{{ gateway_security_policies_id }}' --required
AND rules_id = '{{ rules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_gateway_security_policies_rules_delete"
    values={[
        { label: 'projects_locations_gateway_security_policies_rules_delete', value: 'projects_locations_gateway_security_policies_rules_delete' }
    ]}
>
<TabItem value="projects_locations_gateway_security_policies_rules_delete">

Deletes a single GatewaySecurityPolicyRule.

```sql
DELETE FROM google.networksecurity.rules
WHERE locations_id = '{{ locations_id }}' --required
AND gateway_security_policies_id = '{{ gateway_security_policies_id }}' --required
AND rules_id = '{{ rules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
