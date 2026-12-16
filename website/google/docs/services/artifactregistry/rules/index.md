--- 
title: rules
hide_title: false
hide_table_of_contents: false
keywords:
  - rules
  - artifactregistry
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the rules resource in the google artifactregistry service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.artifactregistry.rules" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td>The name of the rule, for example: `projects/p1/locations/us-central1/repositories/repo1/rules/rule1`.</td>
</tr>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>The action this rule takes. (ACTION_UNSPECIFIED, ALLOW, DENY)</td>
</tr>
<tr>
    <td><CopyableCode code="condition" /></td>
    <td><code>object</code></td>
    <td>Optional. A CEL expression for conditions that must be met in order for the rule to apply. If not provided, the rule matches all objects. (id: Expr)</td>
</tr>
<tr>
    <td><CopyableCode code="operation" /></td>
    <td><code>string</code></td>
    <td> (OPERATION_UNSPECIFIED, DOWNLOAD)</td>
</tr>
<tr>
    <td><CopyableCode code="packageId" /></td>
    <td><code>string</code></td>
    <td>The package ID the rule applies to. If empty, this rule applies to all packages inside the repository.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td>The name of the rule, for example: `projects/p1/locations/us-central1/repositories/repo1/rules/rule1`.</td>
</tr>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>The action this rule takes. (ACTION_UNSPECIFIED, ALLOW, DENY)</td>
</tr>
<tr>
    <td><CopyableCode code="condition" /></td>
    <td><code>object</code></td>
    <td>Optional. A CEL expression for conditions that must be met in order for the rule to apply. If not provided, the rule matches all objects. (id: Expr)</td>
</tr>
<tr>
    <td><CopyableCode code="operation" /></td>
    <td><code>string</code></td>
    <td> (OPERATION_UNSPECIFIED, DOWNLOAD)</td>
</tr>
<tr>
    <td><CopyableCode code="packageId" /></td>
    <td><code>string</code></td>
    <td>The package ID the rule applies to. If empty, this rule applies to all packages inside the repository.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-rules_id"><code>rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a rule.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists rules.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-rule_id"><code>rule_id</code></a></td>
    <td>Creates a rule.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-rules_id"><code>rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a rule.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-rules_id"><code>rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a rule.</td>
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
<tr id="parameter-repositories_id">
    <td><CopyableCode code="repositories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoriesId)</td>
</tr>
<tr id="parameter-rules_id">
    <td><CopyableCode code="rules_id" /></td>
    <td><code>string</code></td>
    <td> (wire: rulesId)</td>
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
<tr id="parameter-rule_id">
    <td><CopyableCode code="rule_id" /></td>
    <td><code>string</code></td>
    <td> (wire: ruleId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a rule.

```sql
SELECT
name,
action,
condition,
operation,
packageId
FROM google.artifactregistry.rules
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND rules_id = '{{ rules_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists rules.

```sql
SELECT
name,
action,
condition,
operation,
packageId
FROM google.artifactregistry.rules
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a rule.

```sql
INSERT INTO google.artifactregistry.rules (
data__action,
data__condition,
data__name,
data__operation,
data__packageId,
locations_id,
repositories_id,
projectsId,
rule_id
)
SELECT 
'{{ action }}',
'{{ condition }}',
'{{ name }}',
'{{ operation }}',
'{{ packageId }}',
'{{ locations_id }}',
'{{ repositories_id }}',
'{{ projectsId }}',
'{{ rule_id }}'
RETURNING
name,
action,
condition,
operation,
packageId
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
    - name: repositories_id
      value: "{{ repositories_id }}"
      description: Required parameter for the rules resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the rules resource.
    - name: action
      value: "{{ action }}"
      description: |
        The action this rule takes.
      valid_values: ['ACTION_UNSPECIFIED', 'ALLOW', 'DENY']
    - name: condition
      description: |
        Optional. A CEL expression for conditions that must be met in order for the rule to apply. If not provided, the rule matches all objects.
      value:
        description: "{{ description }}"
        expression: "{{ expression }}"
        location: "{{ location }}"
        title: "{{ title }}"
    - name: name
      value: "{{ name }}"
      description: |
        The name of the rule, for example: \`projects/p1/locations/us-central1/repositories/repo1/rules/rule1\`.
    - name: operation
      value: "{{ operation }}"
      valid_values: ['OPERATION_UNSPECIFIED', 'DOWNLOAD']
    - name: packageId
      value: "{{ packageId }}"
      description: |
        The package ID the rule applies to. If empty, this rule applies to all packages inside the repository.
    - name: rule_id
      value: "{{ rule_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a rule.

```sql
UPDATE google.artifactregistry.rules
SET 
data__action = '{{ action }}',
data__condition = '{{ condition }}',
data__name = '{{ name }}',
data__operation = '{{ operation }}',
data__packageId = '{{ packageId }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND rules_id = '{{ rules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
action,
condition,
operation,
packageId;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a rule.

```sql
DELETE FROM google.artifactregistry.rules
WHERE locations_id = '{{ locations_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND rules_id = '{{ rules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
